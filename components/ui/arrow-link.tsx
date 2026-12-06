import { ArrowRightOutlined } from "@lineiconshq/free-icons";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

// Green text link with an arrow: the quiet "read more" action.
export function ArrowLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "group inline-flex items-center gap-2 rounded-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      {...props}
    >
      {children}
      <Icon icon={ArrowRightOutlined} size={20} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
