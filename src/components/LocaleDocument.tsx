"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function LocaleDocument() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = pathname.startsWith("/am")
      ? "am"
      : pathname.startsWith("/so")
        ? "so"
        : "en";
  }, [pathname]);
  return null;
}
