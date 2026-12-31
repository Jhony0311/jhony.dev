import type { ReactNode } from "react";

type PillLinkProps = {
  readonly href: string;
  readonly children: ReactNode;
  readonly target?: "_blank" | "_self" | "_parent" | "_top";
  readonly rel?: string;
  readonly className?: string;
};

const BASE_CLASSNAME =
  "inline-flex max-w-full items-center gap-1.5 rounded-full border border-heading bg-paper-hover px-4 py-2 font-display text-sm font-medium text-heading no-underline transition-all duration-200 hover:border-heading hover:bg-heading hover:text-paper active:-translate-y-px";

export function PillLink({ href, children, target, rel, className }: PillLinkProps) {
  const mergedClassName = `${BASE_CLASSNAME} ${className ?? ""}`.trim();

  return (
    <a href={href} target={target} rel={rel} className={mergedClassName}>
      {children}
    </a>
  );
}
