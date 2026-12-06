"use client";

import { XmarkOutlined } from "@lineiconshq/free-icons";
import { cva, type VariantProps } from "class-variance-authority";
import { Dialog as DialogPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

// One Radix Dialog, two shapes: a centred dialog and a right-hand sheet (mobile menu).
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

const contentVariants = cva(
  "fixed z-50 flex flex-col gap-6 bg-background p-6 text-foreground outline-none",
  {
    variants: {
      side: {
        center:
          "top-1/2 left-1/2 w-[calc(100%-32px)] max-w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-card data-[state=closed]:animate-dialog-out data-[state=open]:animate-dialog-in",
        right:
          "inset-y-0 right-0 h-full w-full max-w-[400px] border-l border-border data-[state=closed]:animate-sheet-out data-[state=open]:animate-sheet-in",
      },
    },
    defaultVariants: { side: "center" },
  },
);

export function DialogContent({
  className,
  children,
  side,
  closeLabel,
  ...props
}: ComponentProps<typeof DialogPrimitive.Content> &
  VariantProps<typeof contentVariants> & {
    /** Accessible name of the close button, from the messages file. */
    closeLabel: string;
  }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 data-[state=closed]:animate-overlay-out data-[state=open]:animate-overlay-in" />
      <DialogPrimitive.Content className={cn(contentVariants({ side }), className)} {...props}>
        {children}
        <DialogPrimitive.Close
          className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-control text-heading outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={closeLabel}
        >
          <Icon icon={XmarkOutlined} size={22} />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("grid gap-2 pr-12", className)} {...props} />;
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      className={cn("font-heading text-[22px] font-semibold leading-tight text-heading", className)}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description className={cn("text-muted-foreground", className)} {...props} />;
}
