import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// 1200 px content + 24 px gutters on each side.
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1248px] px-6", className)} {...props} />;
}
