import type { PropsWithChildren } from "react";

import { cn } from "@/lib/utils";

export function PageContainer(props: Readonly<PropsWithChildren<{ className?: string }>>) {
  return (
    <div className={cn("w-screen h-screen p-2 sm:p-4", props.className)}>{props.children}</div>
  );
}
