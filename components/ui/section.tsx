import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Page rhythm: 120 px apart on desktop, 72 px on mobile; white and fog alternate, mint for highlights.
const sectionVariants = cva("py-18 md:py-30", {
  variants: {
    tone: {
      default: "bg-background",
      muted: "bg-muted",
      accent: "bg-accent text-accent-foreground",
    },
  },
  defaultVariants: { tone: "default" },
});

export function Section({
  className,
  tone,
  ...props
}: ComponentProps<"section"> & VariantProps<typeof sectionVariants>) {
  return <section className={cn(sectionVariants({ tone }), className)} {...props} />;
}

// Section headline + optional eyebrow and intro, kept to the 640 px text measure.
export function SectionHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mb-10 max-w-[640px] md:mb-14", className)} {...props} />;
}

export function SectionEyebrow({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("mb-3 text-sm font-medium text-primary", className)} {...props} />;
}

export function SectionTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn("text-[30px] font-semibold leading-[1.1] tracking-[-0.01em] md:text-[44px]", className)}
      {...props}
    />
  );
}

export function SectionIntro({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("mt-4 text-[18px] leading-[1.55] md:text-[20px]", className)} {...props} />;
}
