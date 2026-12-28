import type { Metadata } from "next";
import { PORTFOLIO_SECTIONS } from "@/lib/sections";
import { PERSONAL_INFO } from "@/data/portfolioData";

const sec = PORTFOLIO_SECTIONS[0];

export const metadata: Metadata = {
  title: sec.title,
  description: sec.description,
};

export default function HomePage() {
  return (
    <>
      <h1>{PERSONAL_INFO.name} — {PERSONAL_INFO.role}</h1>
      <p>{PERSONAL_INFO.tagline}</p>
    </>
  );
}
