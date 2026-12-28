"use client";

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { selectDivision, type DivisionId } from "@/lib/divisions";
import { scrollToTarget } from "@/components/LenisProvider";

/** Site navigation shared by the header menus: glide when the target is on this page, change page when it isn't. */
export function useSiteNav() {
  const pathname = usePathname();
  const router = useRouter();

  /** 0 is the home page's top; "#id" is a section here, or on the home page; "/path" is another page. */
  const goTo = useCallback(
    (target: number | string) => {
      if (typeof target === "number") {
        if (pathname === "/") scrollToTarget(target);
        else router.push("/");
        return;
      }
      if (target.startsWith("/")) {
        if (pathname === target.split("?")[0]) scrollToTarget(0);
        else router.push(target);
        return;
      }
      if (document.querySelector(target)) scrollToTarget(target);
      else router.push(`/${target}`);
    },
    [pathname, router]
  );

  const pickDivision = useCallback(
    (id: DivisionId) => {
      if (pathname.startsWith("/divisions/")) {
        selectDivision(id);
        scrollToTarget(0);
      } else {
        router.push(`/divisions/${id}`);
      }
    },
    [pathname, router]
  );

  return { goTo, pickDivision };
}
