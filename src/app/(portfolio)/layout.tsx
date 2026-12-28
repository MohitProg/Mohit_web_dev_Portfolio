import React from "react";
import { PortfolioShell } from "@/components/portfolio/PortfolioShell";

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PortfolioShell />
      {/* Route metadata & static children kept mounted cleanly without duplicate visual output */}
      <div className="sr-only" aria-hidden="true">
        {children}
      </div>
    </>
  );
}
