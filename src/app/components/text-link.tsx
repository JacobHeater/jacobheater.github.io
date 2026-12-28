import Link from 'next/link';
import { SITE_URL } from '@/app/site';

interface TextLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
}

/**
 * Inline text link: primary color, underlined on hover (.text-link in
 * globals.css). Links to other sites open in a new tab; this site's own
 * address does not. Plain <a> elements
 * inside `.prose` get the same style without this component.
 */
export function TextLink({ href, className, ...props }: TextLinkProps) {
  const classes = `text-link ${className ?? ''}`;

  if (/^https?:\/\//.test(href) && !href.startsWith(SITE_URL)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
        className={classes}
      />
    );
  }

  if (href.startsWith('/')) {
    return <Link href={href} {...props} className={classes} />;
  }

  // mailto:, tel: and #anchors
  return <a href={href} {...props} className={classes} />;
}
