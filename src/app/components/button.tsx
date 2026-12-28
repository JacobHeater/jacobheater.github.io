import React from 'react';
import Link from 'next/link';

/*
 * Buttons. Every button and button-like link on the site comes from here, and
 * there is one look and one size: a blue-tinted fill with a blue hairline,
 * which brightens a little on hover, with a faint glow in dark mode.
 *
 *   default   every action
 *   quiet     the same button without fill or border until hovered. Only for
 *             navigation chrome (back links, icon buttons) and a dialog's Cancel
 */
export type ButtonVariant = 'default' | 'quiet';

const base =
  'group inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border text-sm font-medium whitespace-nowrap select-none no-underline transition-[color,background-color,border-color,box-shadow] duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 aria-disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
  default:
    'border-primary/40 bg-primary-soft text-primary hover:border-primary/60 hover:bg-primary/15 hover:text-primary dark:hover:shadow-[0_0_6px_color-mix(in_srgb,var(--primary)_15%,transparent)]',
  quiet:
    'border-transparent text-muted hover:bg-primary-soft hover:text-primary',
};

interface ButtonStyleProps {
  variant?: ButtonVariant;
  /** Square, for a button that holds only an icon. */
  iconOnly?: boolean;
}

/** Class string for anything that should look like a button (e.g. a plain <a>). */
export function buttonClasses({
  variant = 'default',
  iconOnly = false,
  className,
}: ButtonStyleProps & { className?: string } = {}) {
  return `${base} ${variants[variant]} ${iconOnly ? 'w-9' : 'px-4'} ${className ?? ''}`;
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  Omit<ButtonStyleProps, 'iconOnly'>;

export function Button({
  variant,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      {...props}
      className={buttonClasses({ variant, className })}
    />
  );
}

type ButtonLinkProps = React.ComponentProps<typeof Link> &
  Omit<ButtonStyleProps, 'iconOnly'>;

export function ButtonLink({
  variant,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link {...props} className={buttonClasses({ variant, className })} />
  );
}

/** Icon-only button. It has no text, so `aria-label` is required. */
export function IconButton({
  variant = 'quiet',
  className,
  type = 'button',
  ...props
}: ButtonProps & { 'aria-label': string }) {
  return (
    <button
      type={type}
      {...props}
      className={buttonClasses({ variant, iconOnly: true, className })}
    />
  );
}
