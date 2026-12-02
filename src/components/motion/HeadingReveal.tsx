"use client";

import type { ReactNode } from "react";

export default function HeadingReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`heading-reveal ${className}`}>{children}</span>;
}
