/**
 * Roll-up text swap on hover (halo-lab pattern). The parent needs the `group` class.
 * The duplicate line is aria-hidden so screen readers read the label once.
 * Under reduced motion the transform is disabled via motion-reduce.
 */
export function RollText({ children, className = '' }: { children: string; className?: string }) {
  return (
    <span className={`relative inline-flex overflow-hidden ${className}`.trim()}>
      <span className="block transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-full block transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-full motion-reduce:hidden"
      >
        {children}
      </span>
    </span>
  );
}
