@AGENTS.md

## Claude Code

- Reviewers live in `.claude/agents/`, skills in `.claude/skills/`: `/check`, `/linkedin-sync`, `/new-post` and `/resume-align`.
- A Stop hook runs lint and typecheck when code files have uncommitted changes. If it reports errors, fix the ones you caused and report the rest.
- Shared instructions belong in `AGENTS.md`. Put only Claude-specific notes here.
