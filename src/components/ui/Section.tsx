import { cn } from "@/lib/cn";

/** Vertical section spacing wrapper. Pass `bleak` to opt out of the container. */
export function Section({
  className,
  children,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section className={cn("py-24 md:py-32", className)} {...props}>
      {children}
    </section>
  );
}

/** Small uppercase eyebrow label used above headings (terracotta accent). */
export function Eyebrow({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "block font-label text-xs uppercase tracking-[0.4em] text-tertiary",
        className,
      )}
    >
      {children}
    </span>
  );
}
