"use client";

import CursorGlow from "./CursorGlow";
import SmoothScroll from "./SmoothScroll";

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <CursorGlow />
      <main>{children}</main>
    </SmoothScroll>
  );
}
