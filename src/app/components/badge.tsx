/** Small non-interactive label, e.g. "Series". */
export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary select-none align-middle ${className ?? ''}`}>
      {children}
    </span>
  );
}
