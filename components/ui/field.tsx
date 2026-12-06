import { ChevronDownOutlined } from "@lineiconshq/free-icons";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

// Shared look for text inputs and native selects: fog fill, 12 px radius, 17 px text (no iOS zoom).
export const controlVariants = cva(
  "w-full min-w-0 rounded-control border border-input bg-muted px-4 text-[17px] text-heading outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
  {
    variants: {
      size: {
        default: "h-12",
        lg: "h-14",
      },
    },
    defaultVariants: { size: "default" },
  },
);

type ControlSize = VariantProps<typeof controlVariants>;

// Field groups one label, one control, an optional description and an error.
export function Field({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("grid content-start gap-2", className)} {...props} />;
}

export function Label({ className, ...props }: ComponentProps<"label">) {
  return <label className={cn("text-[15px] font-medium text-heading", className)} {...props} />;
}

export function FieldDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

// Renders nothing without a message; role="alert" makes screen readers announce it when it appears.
export function FieldError({ className, children, ...props }: ComponentProps<"p">) {
  if (!children) return null;
  return (
    <p role="alert" className={cn("text-sm font-medium text-destructive", className)} {...props}>
      {children}
    </p>
  );
}

export function Input({ className, size, ...props }: Omit<ComponentProps<"input">, "size"> & ControlSize) {
  return <input className={cn(controlVariants({ size }), className)} {...props} />;
}

// Native select: the platform picker is the most usable one on phones.
export function NativeSelect({
  className,
  size,
  ...props
}: Omit<ComponentProps<"select">, "size"> & ControlSize) {
  return (
    <div className="relative">
      <select
        className={cn(controlVariants({ size }), "cursor-pointer appearance-none pr-11", className)}
        {...props}
      />
      <Icon
        icon={ChevronDownOutlined}
        size={20}
        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}
