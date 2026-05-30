import { cn } from "@/lib/cn";

/** Page-width container: max 1280px with responsive horizontal margins. */
export function Container({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-frame px-margin-mobile md:px-margin-desktop",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
