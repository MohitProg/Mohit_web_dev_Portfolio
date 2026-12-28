import type { Metadata } from "next";
import { PORTFOLIO_SECTIONS } from "@/lib/sections";

const sec = PORTFOLIO_SECTIONS[7];

export const metadata: Metadata = {
  title: sec.title,
  description: sec.description,
};

export default function WritingPage() {
  return <h1>{sec.title}</h1>;
}
