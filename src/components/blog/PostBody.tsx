import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import { FOCUS_RING } from "@/components/home/styles";
import { plainText, type BodyBlock, type TextBlock } from "@/lib/blog";

/** A heading's address within the page. */
export const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Bold, italic and links. */
function Text({ block }: { block: TextBlock }) {
  return block.children.map(({ _key, text, marks = [] }) => (
    <Fragment key={_key}>
      {marks.reduce<ReactNode>((inside, mark) => {
        if (mark === "strong") return <strong className="font-semibold text-[#0a1230]">{inside}</strong>;
        if (mark === "em") return <em>{inside}</em>;
        const href = block.markDefs?.find((d) => d._key === mark)?.href;
        return href ? (
          <a href={href} className={`font-medium text-brand underline underline-offset-4 ${FOCUS_RING}`}>
            {inside}
          </a>
        ) : (
          inside
        );
      }, text)}
    </Fragment>
  ));
}

/** An article's text, lists and pictures. */
export default function PostBody({ body }: { body: BodyBlock[] }) {
  const parts: ReactNode[] = [];
  for (let i = 0; i < body.length; i++) {
    const block = body[i];
    if (block._type === "image") {
      if (block.src)
        parts.push(
          <div key={block._key} className="relative mt-10 aspect-[3/2] overflow-hidden rounded-[8px] bg-[#f2f2f3]">
            <Image src={block.src} alt={block.alt ?? ""} fill sizes="(max-width: 740px) 92vw, 700px" className="object-cover" />
          </div>
        );
      continue;
    }
    if (block._type !== "block") continue;
    if (block.listItem) {
      // Neighbouring points of the same kind make one list.
      const items = [block];
      for (let next = body[i + 1]; next?._type === "block" && next.listItem === block.listItem; next = body[i + 1]) {
        items.push(next);
        i++;
      }
      const List = block.listItem === "number" ? "ol" : "ul";
      parts.push(
        <List key={block._key} className={`mt-5 space-y-2 pl-5 marker:text-brand first:mt-0 ${List === "ol" ? "list-decimal" : "list-disc"}`}>
          {items.map((item) => (
            <li key={item._key} className="pl-2">
              <Text block={item} />
            </li>
          ))}
        </List>
      );
      continue;
    }
    const text = plainText(block);
    if (!text.trim()) continue;
    parts.push(
      block.style === "h2" ? (
        <h2 key={block._key} id={anchor(text)} className="mt-10 scroll-mt-6 text-2xl font-semibold leading-tight tracking-[-0.025em] text-[#0a1230] first:mt-0 lg:text-[28px]">
          {text}
        </h2>
      ) : block.style === "h3" ? (
        <h3 key={block._key} className="mt-8 text-xl font-semibold leading-tight tracking-[-0.02em] text-[#0a1230] first:mt-0">
          {text}
        </h3>
      ) : (
        <p key={block._key} className="mt-5 first:mt-0">
          <Text block={block} />
        </p>
      )
    );
  }
  return parts;
}
