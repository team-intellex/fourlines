import type { ReactNode } from "react";

/** The large first heading of a page, rising into place. Wrap the strong part in <b>. */
export default function PageTitle({ children, text }: { children: ReactNode; text?: string }) {
  return (
    <header>
      <h1 className="font-tertiary text-[clamp(44px,6cqw,104px)] font-normal leading-[1.02] tracking-[-0.05em] [&_b]:font-semibold">
        <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <span className="line-rise block">{children}</span>
        </span>
      </h1>
      {text && <p className="division-in mt-6 max-w-[56ch] text-pretty text-lg leading-relaxed text-slate-600 lg:text-xl">{text}</p>}
    </header>
  );
}
