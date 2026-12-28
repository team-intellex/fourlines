"use client";

import type { ComponentProps } from "react";
import Link from "next/link";

/**
 * A real link (search engines and "open in new tab" can follow it) whose plain
 * click runs `onGo` instead, for the site's own glides and page changes.
 */
export default function SiteLink({ onGo, ...props }: ComponentProps<typeof Link> & { onGo: () => void }) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        // Lenis would otherwise start a second glide to the same "#section".
        e.stopPropagation();
        onGo();
      }}
    />
  );
}
