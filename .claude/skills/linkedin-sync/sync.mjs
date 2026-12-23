// Compares a LinkedIn data export, or text read from the live profile, with
// resume.ts and writes a local page of old and new text. Makes no network
// requests.
// Usage: node sync.mjs [export.zip | live.json] [--descriptions] [--dir folder]
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { inflateRawSync } from 'node:zlib';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const RESUME = join(ROOT, 'src/app/about/resume/data/resume/resume.ts');

// Checked 2026-12-23. LinkedIn's edit form states the description limit, and
// its Help page states the skills cap:
// https://www.linkedin.com/help/linkedin/answer/a549047
// The rest are third-party figures. Fields not listed have no known limit.
const LIMITS = {
  Headline: { max: 220 },
  About: { max: 2600 },
  Title: { max: 100 },
  Company: { max: 100 },
  Location: { max: 100 },
  Description: { max: 2000, confirmed: true },
  Skills: { max: 100, confirmed: true },
};

// Accepted headers per field, compared without case. A missing required
// column stops the run; a missing optional one is reported as not compared.
const COLUMNS = {
  profile: {
    first: { names: ['First Name'], required: true },
    last: { names: ['Last Name'], required: true },
    headline: { names: ['Headline'] },
    about: { names: ['Summary', 'About'] },
  },
  positions: {
    company: { names: ['Company Name', 'Company'], required: true },
    title: { names: ['Title', 'Position'], required: true },
    description: { names: ['Description'] },
    location: { names: ['Location'] },
    start: { names: ['Started On', 'Start Date'] },
    end: { names: ['Finished On', 'End Date'] },
  },
  education: {
    school: { names: ['School Name', 'School'], required: true },
    degree: { names: ['Degree Name', 'Degree'] },
    field: { names: ['Field Of Study'] },
    start: { names: ['Start Date', 'Started On'] },
    end: { names: ['End Date', 'Finished On'] },
    notes: { names: ['Notes', 'Description'] },
    activities: { names: ['Activities', 'Activities and Societies'] },
  },
  skills: { name: { names: ['Name', 'Skill', 'Skill Name'], required: true } },
};

const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

class Stop extends Error {}
const stop = (message) => {
  throw new Stop(message);
};
// Export text goes to a terminal: drop control characters except newlines.
const printable = (text) => text.replace(/[^\P{C}\n]/gu, '');

// --- Reading the export ---

function listZip(buffer) {
  let end = buffer.length - 22;
  while (end >= 0 && buffer.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) stop('That file is not a complete ZIP. Download it again.');
  const count = buffer.readUInt16LE(end + 10);
  let at = buffer.readUInt32LE(end + 16);
  if (count === 0xffff || at === 0xffffffff) stop('ZIP64 is not supported.');
  const entries = [];
  for (let i = 0; i < count; i++) {
    if (buffer.readUInt32LE(at) !== 0x02014b50) stop('The ZIP is damaged.');
    const nameLength = buffer.readUInt16LE(at + 28);
    entries.push({
      name: buffer.toString('utf8', at + 46, at + 46 + nameLength),
      encrypted: (buffer.readUInt16LE(at + 8) & 1) === 1,
      method: buffer.readUInt16LE(at + 10),
      size: buffer.readUInt32LE(at + 20),
      offset: buffer.readUInt32LE(at + 42),
    });
    at +=
      46 +
      nameLength +
      buffer.readUInt16LE(at + 30) +
      buffer.readUInt16LE(at + 32);
  }
  return entries;
}

function readEntry(buffer, entry) {
  if (entry.encrypted) stop(`${entry.name} is encrypted.`);
  const { offset } = entry;
  const start =
    offset +
    30 +
    buffer.readUInt16LE(offset + 26) +
    buffer.readUInt16LE(offset + 28);
  const data = buffer.subarray(start, start + entry.size);
  if (entry.method === 0) return data.toString('utf8');
  if (entry.method !== 8) stop(`${entry.name} uses unsupported compression.`);
  return inflateRawSync(data, { maxOutputLength: 20_000_000 }).toString('utf8');
}

function parseCsv(input) {
  const text = input.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  const endRow = () => {
    row.push(cell);
    if (row.some((value) => value.trim())) rows.push(row);
    row = [];
    cell = '';
  };
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char !== '"') cell += char;
      else if (text[i + 1] === '"') cell += text[++i];
      else quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === ',') {
      row.push(cell);
      cell = '';
    } else if (char === '\n') endRow();
    else if (char !== '\r') cell += char;
  }
  if (quoted) stop('A CSV has an unclosed quote, so it cannot be trusted.');
  endRow();
  return rows;
}

// Returns only the columns we need. Profile.csv also holds an address and a
// birth date, which must not go any further than this function.
function readTable(kind, csv) {
  const [headers = [], ...rows] = parseCsv(csv);
  console.log(`${kind} columns: ${printable(headers.join(', '))}`);
  const clean = headers.map((header) => header.trim().toLowerCase());
  const index = {};
  for (const [key, { names, required }] of Object.entries(COLUMNS[kind])) {
    index[key] = names
      .map((name) => clean.indexOf(name.toLowerCase()))
      .find((i) => i >= 0);
    if (index[key] === undefined && required) {
      stop(
        `The ${kind} CSV has no "${names[0]}" column. ` +
          `Its columns are: ${printable(headers.join(', ')) || '(none)'}`
      );
    }
  }
  return {
    has: (key) => index[key] !== undefined,
    rows: rows.map((row) =>
      Object.fromEntries(
        Object.entries(index).map(([key, i]) => [
          key,
          (row[i] ?? '').replace(/\r\n?/g, '\n').trim(),
        ])
      )
    ),
  };
}

// Text Claude read from the live profile: { profile: [{ first, last }],
// positions: [{ company, title, start, end, description }] }, with the same
// field names as COLUMNS. A field left out of every row is reported as not
// compared. One left out of only some rows stops the run, because it was
// probably misread; use "" for a field that is empty on LinkedIn.
function readLive(file) {
  if (!existsSync(file)) stop(`No file at ${file}.`);
  const data = JSON.parse(readFileSync(file, 'utf8'));
  for (const [kind, rows] of Object.entries(data)) {
    const keys = new Set(rows.flatMap((row) => Object.keys(row)));
    rows.forEach((row, i) => {
      const missing = [...keys].filter((key) => !(key in row));
      if (missing.length) {
        stop(`${kind} row ${i + 1} in ${file} has no ${missing.join(', ')}.`);
      }
    });
  }
  return (kind) =>
    data[kind] && {
      has: (key) => data[kind].some((row) => key in row),
      rows: data[kind].map((row) =>
        Object.fromEntries(
          Object.keys(COLUMNS[kind]).map((key) => [key, row[key] ?? ''])
        )
      ),
    };
}

function readZip(zip) {
  const buffer = readFileSync(zip);
  const entries = listZip(buffer);
  console.log(`${zip} contains:`);
  for (const { name } of entries) console.log(`  ${printable(name)}`);
  return (kind) => {
    const found = entries.filter(
      ({ name }) => name.split(/[\\/]/).pop().toLowerCase() === `${kind}.csv`
    );
    if (found.length > 1) stop(`The ZIP has more than one ${kind} CSV.`);
    return found[0] && readTable(kind, readEntry(buffer, found[0]));
  };
}

function findZip(dir, given) {
  if (given) {
    if (!existsSync(given)) stop(`No file at ${given}.`);
    return given;
  }
  const zips = existsSync(dir)
    ? readdirSync(dir).filter((name) => /\.zip$/i.test(name))
    : [];
  if (zips.length === 0) stop(`No LinkedIn export ZIP in ${dir}.`);
  if (zips.length > 1) {
    stop(`More than one ZIP in ${dir}. Pass one: ${zips.join(', ')}`);
  }
  return join(dir, zips[0]);
}

async function loadResume() {
  const ts = createRequire(join(ROOT, 'package.json'))('typescript');
  const { outputText } = ts.transpileModule(readFileSync(RESUME, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: 'ES2022' },
  });
  const url = `data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`;
  return (await import(url)).resume;
}

// --- Comparing ---

const squash = (text) => text.normalize('NFC').replace(/\s+/g, ' ').trim();
const plain = (text) => squash(text.replace(/^[ \t]*[•\-*–][ \t]+/gm, ''));
const same = (a, b) => plain(a) === plain(b);
const nameKey = (text) =>
  squash(text)
    .toLowerCase()
    .replace(/[.,]/g, '')
    .replace(/\s+(inc|llc|llp|ltd|corp|corporation)$/, '');

// "Amazon Web Services (AWS)" counts as "AWS", and "React.js" as "React".
const skillKeys = (text) => {
  const parts = [text, text.replace(/\([^)]*\)/g, '')];
  for (const [, inner] of text.matchAll(/\(([^)]*)\)/g)) parts.push(inner);
  return parts
    .map((part) => squash(part).toLowerCase().replace(/\.js$/, ''))
    .filter(Boolean);
};

const resumeDate = (date) =>
  date instanceof Date
    ? { year: date.getFullYear(), month: date.getMonth() }
    : { present: true };

// null means there is text we cannot read as a date.
function exportDate(text, isEnd) {
  if (!text || /^present$/i.test(text)) return isEnd ? { present: true } : null;
  if (/^\d{4}$/.test(text)) return { year: Number(text) };
  const match = /^([a-z]{3})[a-z]*\.? (\d{4})$/i.exec(text);
  const month = match
    ? MONTHS.findIndex((m) => m.toLowerCase() === match[1].toLowerCase())
    : -1;
  return month < 0 ? null : { year: Number(match[2]), month };
}

const dateText = (date) =>
  date.present ? 'Present' : `${MONTHS[date.month]} ${date.year}`;

// LinkedIn lets education dates be a year alone, so accept that there.
function sameDate(ours, theirs, yearIsEnough) {
  if (!theirs) return false;
  if (ours.present || theirs.present) return ours.present === theirs.present;
  if (ours.year !== theirs.year) return false;
  return theirs.month === undefined
    ? yearIsEnough
    : ours.month === theirs.month;
}

const monthGap = (ours, theirs) =>
  theirs?.year === undefined
    ? Infinity
    : Math.abs(
        (ours.year - theirs.year) * 12 +
          ours.month -
          (theirs.month ?? ours.month)
      );

// Pairs each resume item with at most one export row, best score first.
// score() returns null when the two cannot be the same thing.
function pair(ours, theirs, score) {
  const options = [];
  for (const a of ours) {
    for (const b of theirs) {
      const value = score(a, b);
      if (value !== null) options.push({ a, b, value });
    }
  }
  options.sort((x, y) => x.value - y.value);
  const pairs = new Map();
  const used = new Set();
  for (const { a, b } of options) {
    if (pairs.has(a) || used.has(b)) continue;
    pairs.set(a, b);
    used.add(b);
  }
  return { pairs, extra: theirs.filter((b) => !used.has(b)) };
}

function scoreRole(role, row) {
  const start = resumeDate(role.startDate);
  const gap = monthGap(start, exportDate(row.start, false));
  const near = Math.min(gap, 9000);
  if (nameKey(role.company) === nameKey(row.company)) {
    if (nameKey(role.title) === nameKey(row.title)) return near;
    return gap <= 12 ? 10_000 + near : null;
  }
  // A contract role may be listed under the staffing agency instead.
  const sameEnd = sameDate(
    resumeDate(role.endDate),
    exportDate(row.end, true),
    false
  );
  return gap === 0 && sameEnd ? 20_000 : null;
}

function scoreSchool(entry, row) {
  if (nameKey(entry.school) !== nameKey(row.school)) return null;
  const gap = monthGap(
    resumeDate(entry.startDate),
    exportDate(row.start, false)
  );
  return Math.min(gap, 9000);
}

function describe(role) {
  if (role.condensed) return null;
  const { max } = LIMITS.Description;
  let text = '';
  let used = 0;
  for (const point of role.keyPoints) {
    const next = `${text}${text && '\n'}• ${point}`;
    if (next.length > max) break;
    text = next;
    used++;
  }
  const left = role.keyPoints.length - used;
  return {
    text,
    note: left
      ? `The last ${left} of ${role.keyPoints.length} resume bullets are left out to stay under ${max} characters.`
      : '',
  };
}

function compare(resume, tables) {
  const skipped = [];
  const sections = [];
  const section = (title) => {
    const groups = [];
    sections.push({ title, groups });
    return (heading, fields, extra = {}) => {
      if (fields.length || extra.only)
        groups.push({ heading, fields, ...extra });
    };
  };
  const field = (label, old, text, options = {}) => ({
    label,
    old,
    text,
    ...options,
  });
  const skip = (kind, keys) => {
    const missing = keys.filter((key) => !tables[kind].has(key));
    if (missing.length) {
      skipped.push(
        `${kind}: no column for ${missing.map((key) => COLUMNS[kind][key].names[0]).join(', ')}`
      );
    }
  };
  const dates = (table, item, row, yearIsEnough) => {
    const fields = [];
    for (const [key, label, value] of [
      ['start', 'Start date', item.startDate],
      ['end', 'End date', item.endDate],
    ]) {
      const ours = resumeDate(value);
      const theirs = row && exportDate(row[key], key === 'end');
      if (row && (!table.has(key) || sameDate(ours, theirs, yearIsEnough))) {
        continue;
      }
      // For a role, a blank end date means it is current.
      const old =
        row && (row[key] || (key === 'end' && !yearIsEnough ? 'Present' : ''));
      const vaguer =
        theirs?.year === ours.year &&
        ours.year !== undefined &&
        theirs.month === undefined;
      fields.push(
        field(label, old, dateText(ours), {
          pick: true,
          conflict: Boolean(old) && !vaguer,
        })
      );
    }
    return fields;
  };

  skip('profile', ['headline', 'about']);
  const profile = tables.profile.rows[0];
  for (const [label, key, text] of [
    ['Headline', 'headline', resume.title],
    ['About', 'about', resume.professionalSummary],
  ]) {
    const add = section(label);
    if (tables.profile.has(key) && !same(profile[key], text)) {
      add('', [field(label, profile[key], text)]);
    }
  }

  const addRole = section('Roles');
  if (tables.positions) {
    const table = tables.positions;
    skip('positions', ['description', 'location', 'start', 'end']);
    const { pairs, extra } = pair(resume.experience, table.rows, scoreRole);
    for (const role of resume.experience) {
      const row = pairs.get(role);
      const fields = [];
      const check = (label, key, text, options) => {
        if (row && (!table.has(key) || same(row[key], text))) return;
        fields.push(field(label, row?.[key], text, options));
      };
      check('Title', 'title', role.title, { conflict: Boolean(row) });
      check('Company', 'company', role.company, { conflict: Boolean(row) });
      check('Location', 'location', role.location, {
        note:
          role.location === 'Remote'
            ? 'LinkedIn sets Remote under Location type. The export may not show it.'
            : '',
      });
      fields.push(...dates(table, role, row, false));
      const description = describe(role);
      if (description) {
        check('Description', 'description', description.text, {
          note: description.note,
        });
        // Say so even when LinkedIn already has the shortened text.
        if (description.note) {
          skipped.push(`${role.title}, ${role.company}: ${description.note}`);
        }
      }
      const kind =
        (role.contract && 'Contract') || (role.freelance && 'Freelance');
      addRole(`${role.title}, ${role.company}`, fields, {
        match: row && `${row.title}, ${row.company}`,
        note: row
          ? ''
          : `Not found on LinkedIn.${kind ? ` Employment type: ${kind}.` : ''}`,
      });
    }
    for (const row of extra) {
      addRole(`${row.title}, ${row.company}`, [], {
        only: [
          `${row.start || 'no start date'} to ${row.end || 'Present'}`,
          row.location,
          row.description,
        ]
          .filter(Boolean)
          .join('\n'),
      });
    }
    skipped.push('positions: employment type and location type');
    if (resume.experience.some((role) => role.condensed)) {
      skipped.push(
        'positions: descriptions of condensed roles, which the site also hides'
      );
    }
  } else skipped.push('roles: the export has no positions CSV');

  const addSchool = section('Education');
  if (tables.education) {
    const table = tables.education;
    skip('education', [
      'degree',
      'field',
      'start',
      'end',
      'notes',
      'activities',
    ]);
    const { pairs, extra } = pair(resume.education, table.rows, scoreSchool);
    for (const entry of resume.education) {
      const row = pairs.get(entry);
      const fields = [];
      if (!row || !same(row.school, entry.school)) {
        fields.push(field('School', row?.school, entry.school));
      }
      // Some exports may hold the field of study in the degree column.
      const degrees = [entry.degree];
      if (!table.has('field')) {
        degrees.push(
          `${entry.degree}, ${entry.fieldOfStudy}`,
          `${entry.degree} ${entry.fieldOfStudy}`
        );
      }
      if (
        !row ||
        (table.has('degree') && !degrees.some((text) => same(row.degree, text)))
      ) {
        fields.push(
          field('Degree', row?.degree, entry.degree, {
            conflict: Boolean(row?.degree),
          })
        );
      }
      if (
        !row ||
        (table.has('field') && !same(row.field, entry.fieldOfStudy))
      ) {
        fields.push(
          field('Field of study', row?.field, entry.fieldOfStudy, {
            conflict: Boolean(row?.field),
          })
        );
      }
      fields.push(...dates(table, entry, row, true));
      if (
        entry.honors &&
        (!row || (table.has('notes') && !same(row.notes, entry.honors)))
      ) {
        fields.push(
          field('Honors', row?.notes, entry.honors, {
            conflict: Boolean(row?.notes),
            note: 'Goes in Grade or Description. Add it to any text already there; the export may not show Grade.',
          })
        );
      }
      // The resume has no fields for these, so they exist only on LinkedIn.
      const only = [!entry.honors && row?.notes, row?.activities]
        .filter(Boolean)
        .join('\n');
      addSchool(entry.school, fields, {
        only,
        note: row ? '' : 'Not found on LinkedIn.',
      });
    }
    for (const row of extra) {
      addSchool(row.school, [], {
        only:
          [row.degree, row.field, row.start, row.end, row.notes, row.activities]
            .filter(Boolean)
            .join('\n') || '(no other details)',
      });
    }
  } else skipped.push('education: the export has no education CSV');

  const addSkill = section('Skills');
  if (tables.skills) {
    const names = tables.skills.rows.map((row) => row.name).filter(Boolean);
    const wanted = [...new Set(resume.skills.flatMap((group) => group.items))];
    const theirKeys = new Set(names.flatMap(skillKeys));
    const ourKeys = new Set(wanted.flatMap(skillKeys));
    const missing = wanted.filter(
      (name) => !skillKeys(name).some((key) => theirKeys.has(key))
    );
    const extra = names.filter(
      (name) => !skillKeys(name).some((key) => ourKeys.has(key))
    );
    const { max } = LIMITS.Skills;
    const total = names.length + missing.length;
    addSkill(
      'Add to LinkedIn',
      missing.map((name) => field('Skill', undefined, name)),
      {
        note:
          `LinkedIn has ${names.length} skills; adding these makes ${total} of ${max} allowed.` +
          (total > max ? ` Remove or skip ${total - max}.` : ''),
        over: total > max,
      }
    );
    if (extra.length)
      addSkill('Not in the resume', [], { only: extra.join('\n') });
  } else skipped.push('skills: the export has no skills CSV');

  return { sections: sections.filter((s) => s.groups.length), skipped };
}

// Keeps the descriptions of roles that are already on LinkedIn, and lists the
// roles that could not be paired so they are not silently dropped.
function onlyDescriptions({ sections, skipped }) {
  const all = sections
    .filter(({ title }) => title === 'Roles')
    .flatMap((section) => section.groups);
  const groups = all
    .filter((group) => group.match)
    .map(({ heading, match, fields }) => ({
      heading,
      note: same(heading, match)
        ? ''
        : `LinkedIn lists this as "${match}". Check that it is the same role.`,
      fields: fields.filter((item) => item.label === 'Description'),
    }))
    .filter((group) => group.fields.length);
  return {
    sections: groups.length ? [{ title: 'Job descriptions', groups }] : [],
    skipped: [
      ...all
        .filter((group) => !group.match)
        .map(({ heading, only }) =>
          only === undefined
            ? `${heading}: in the resume, not matched on LinkedIn`
            : `${heading}: on LinkedIn, not matched in the resume`
        ),
      'everything except the descriptions of roles already on LinkedIn',
      ...skipped.filter((text) => /description|bullets/i.test(text)),
    ],
  };
}

// --- Output ---

const escapeHtml = (text) =>
  text.replace(
    /[&<>"']/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        char
      ]
  );

const CSS = `
:root { color-scheme: light dark; --line: light-dark(#d0d0d0, #444); --warn: light-dark(#9a3412, #fdba74); }
body { font: 16px/1.5 system-ui, sans-serif; max-width: 70rem; margin: 0 auto; padding: 1.5rem; }
h2 { margin-top: 2.5rem; border-bottom: 1px solid var(--line); }
h4 { margin: 1rem 0 .25rem; }
pre { font: inherit; white-space: pre-wrap; overflow-wrap: anywhere; margin: .25rem 0; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.pair > div, .only { border: 1px solid var(--line); border-radius: 6px; padding: .75rem; min-width: 0; }
.meta { font-size: .875rem; opacity: .8; margin: 0; }
.warn { color: var(--warn); font-weight: 600; opacity: 1; }
button { font: inherit; padding: .25rem .75rem; margin-top: .5rem; cursor: pointer; }
@media (max-width: 40rem) { .pair { grid-template-columns: 1fr; } }
`;

const SCRIPT = `
document.addEventListener('click', async (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const source = button.parentElement.querySelector('pre');
  let copied = false;
  try {
    await navigator.clipboard.writeText(source.textContent);
    copied = true;
  } catch {
    const area = document.createElement('textarea');
    area.value = source.textContent;
    document.body.append(area);
    area.select();
    copied = document.execCommand('copy');
    area.remove();
  }
  if (!copied) getSelection().selectAllChildren(source);
  button.textContent = copied ? 'Copied' : 'Press Ctrl+C';
  setTimeout(() => { button.textContent = 'Copy'; }, 2000);
});
`;

function counter({ label, text, pick }) {
  if (pick)
    return { text: 'Choose this in LinkedIn’s date menus', over: false };
  const max = LIMITS[label]?.max;
  if (!max)
    return { text: `${text.length} characters, limit not found`, over: false };
  const { confirmed } = LIMITS[label];
  return {
    text: `${text.length} / ${max} characters${confirmed ? '' : ' (limit not confirmed by LinkedIn)'}`,
    over: text.length > max,
  };
}

function renderField(item) {
  const count = counter(item);
  return `
<h4>${escapeHtml(item.label)}</h4>
${item.conflict ? '<p class="meta warn">LinkedIn states a different fact. Decide which is right before changing it.</p>' : ''}
${item.note ? `<p class="meta">${escapeHtml(item.note)}</p>` : ''}
<div class="pair">
<div><p class="meta">On LinkedIn now</p>${item.old ? `<pre>${escapeHtml(item.old)}</pre>` : '<p><em>Empty</em></p>'}</div>
<div><p class="meta">From the resume</p><pre>${escapeHtml(item.text)}</pre>
<p class="meta${count.over ? ' warn' : ''}">${count.text}</p>
<button type="button" aria-label="Copy ${escapeHtml(item.label)}: ${escapeHtml(item.text.slice(0, 40))}">Copy</button></div>
</div>`;
}

function renderPage({ sections, skipped }) {
  const hash = (text) =>
    `'sha256-${createHash('sha256').update(text).digest('base64')}'`;
  const body = sections.map(
    ({ title, groups }) =>
      `<section><h2>${title}</h2>${groups
        .map(
          (group) => `
${group.heading ? `<h3>${escapeHtml(group.heading)}</h3>` : ''}
${group.note ? `<p class="${group.over ? 'warn' : ''}">${escapeHtml(group.note)}</p>` : ''}
${group.fields.map(renderField).join('')}
${group.only ? `<p class="meta warn">Only on LinkedIn. Decide whether the resume should have it.</p><pre class="only">${escapeHtml(group.only)}</pre>` : ''}`
        )
        .join('')}</section>`
  );
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${hash(CSS)}; script-src ${hash(SCRIPT)}">
<meta name="viewport" content="width=device-width">
<title>LinkedIn update</title>
<style>${CSS}</style>
</head>
<body>
<h1>LinkedIn update</h1>
${body.join('\n') || '<p><strong>Nothing differs</strong> in the fields that were compared.</p>'}
${skipped.length ? `<h2>Not compared</h2><ul>${skipped.map((text) => `<li>${escapeHtml(text)}</li>`).join('')}</ul>` : ''}
<script>${SCRIPT}</script>
</body>
</html>
`;
}

function printReport({ sections, skipped }) {
  const indent = (text) => printable(text).replace(/^/gm, '    ');
  if (!sections.length)
    console.log('\nNothing differs in the compared fields.');
  for (const { title, groups } of sections) {
    console.log(`\n## ${title}`);
    for (const group of groups) {
      if (group.heading) console.log(`${printable(group.heading)}`);
      if (group.note) console.log(`  ${printable(group.note)}`);
      if (group.only) console.log(`  ONLY ON LINKEDIN\n${indent(group.only)}`);
      for (const item of group.fields) {
        const flags = [
          item.conflict && 'CONFLICT',
          counter(item).over && 'OVER LIMIT',
        ].filter(Boolean);
        console.log(
          `  ${[item.label, ...flags].join(' - ')}: ${item.text.length > 80 ? 'see page' : item.text}`
        );
        if (item.old) console.log(`    LinkedIn has:\n${indent(item.old)}`);
      }
    }
  }
  if (skipped.length) console.log(`\nNot compared:\n- ${skipped.join('\n- ')}`);
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { dir: { type: 'string' }, descriptions: { type: 'boolean' } },
  });
  const dir = resolve(values.dir ?? join(ROOT, '.local/linkedin'));
  const output = join(dir, 'update.html');

  const fromRoot = relative(ROOT, output);
  if (!fromRoot.startsWith('..') && !isAbsolute(fromRoot)) {
    const ignored = spawnSync('git', ['check-ignore', '-q', output], {
      cwd: ROOT,
      windowsHide: true,
    });
    if (ignored.status !== 0) stop(`${fromRoot} is not gitignored.`);
  }

  const [input] = positionals;
  const read = /\.json$/i.test(input ?? '')
    ? readLive(input)
    : readZip(findZip(dir, input));

  const resume = await loadResume();
  const profile = read('profile');
  if (!profile) stop('There is no profile data, so its owner is unknown.');
  const owner = profile.rows.map((row) => squash(`${row.first} ${row.last}`));
  if (
    owner.length !== 1 ||
    owner[0].toLowerCase() !== resume.fullName.toLowerCase()
  ) {
    stop(`The profile is not for ${resume.fullName}.`);
  }

  const positions = read('positions');
  if (
    values.descriptions &&
    !(positions?.rows.length && positions.has('description'))
  ) {
    stop('There are no job descriptions to compare.');
  }
  const all = compare(resume, {
    profile,
    positions,
    education: read('education'),
    skills: read('skills'),
  });
  const result = values.descriptions ? onlyDescriptions(all) : all;
  mkdirSync(dir, { recursive: true });
  writeFileSync(output, renderPage(result));
  printReport(result);
  console.log(`\nWrote ${output}`);
}

try {
  await main();
} catch (error) {
  if (!(error instanceof Stop)) throw error;
  console.error(
    `Stopped: ${error.message}\nupdate.html was not updated; ignore any older copy.`
  );
  process.exitCode = 1;
}
