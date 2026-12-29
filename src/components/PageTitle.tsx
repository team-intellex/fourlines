import type { ReactNode } from "react";
import { TITLE } from "@/components/home/styles";

/** The large first heading of a page, rising into place. Wrap the strong part in <b>. */
export default function PageTitle({ children, text }: { children: ReactNode; text?: string }) {
  return (
    <header>
      <h1 className={TITLE}>
        <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <span className="line-rise block">{children}</span>
        </span>
      </h1>
      {text && <p className="division-in mt-6 max-w-[56ch] text-pretty text-lg leading-relaxed text-slate-600 lg:text-xl">{text}</p>}
    </header>
  );
}
