import { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type SectionContainerProps = PropsWithChildren<{
  id?: string;
  className?: string;
  innerClassName?: string;
}>;

export function SectionContainer({
  id,
  className,
  innerClassName,
  children,
}: SectionContainerProps) {
  return (
    <section id={id} className={cn("section-shell", className)}>
      <div className={cn("section-inner", innerClassName)}>{children}</div>
    </section>
  );
}
