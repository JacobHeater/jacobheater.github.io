/** Neon hairline separator. Pass barStyle to adjust spacing. */
export function DividerBar({ barStyle }: { barStyle?: React.CSSProperties }) {
  return (
    <div
      role="separator"
      className="neon-rule h-px w-full my-8 block print:hidden"
      style={barStyle}
    />
  );
}
