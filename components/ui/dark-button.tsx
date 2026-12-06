import { ArrowRightOutlined } from "@lineiconshq/free-icons";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

// Ink pill with a round arrow chip: for places where a green button would blend in.
export function DarkButtonLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "group inline-flex h-14 items-center gap-4 rounded-full bg-heading py-2 pr-2 pl-7 text-[17px] font-medium text-background outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
      {...props}
    >
      {children}
      <span className="flex size-10 items-center justify-center rounded-full bg-background text-heading transition-transform group-hover:translate-x-0.5">
        <Icon icon={ArrowRightOutlined} size={20} />
      </span>
    </Link>
  );
}
