import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "white" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-label uppercase tracking-widest transition-all duration-300 cursor-pointer rounded-sm";

const variants: Record<Variant, string> = {
  // Solid ivory fill, emerald text — the headline CTA
  primary:
    "bg-secondary-fixed text-primary-container hover:bg-tertiary",
  // Outlined ghost — 1px secondary keyline, fills on hover
  secondary:
    "border border-secondary text-secondary hover:bg-secondary hover:text-primary-container",
  // Inverse-section button: emerald fill on ivory backgrounds
  white:
    "bg-primary-container text-secondary hover:bg-background",
  // Subtle ghost — terracotta on hover
  ghost:
    "border border-secondary/40 text-secondary hover:border-tertiary hover:text-tertiary",
};

const sizes: Record<Size, string> = {
  sm: "px-6 py-2 text-[10px]",
  md: "px-8 py-4 text-xs",
  lg: "px-10 py-5 text-sm",
};

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (external) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
