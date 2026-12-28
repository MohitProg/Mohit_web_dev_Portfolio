import type { Metadata } from "next";
import { PORTFOLIO_SECTIONS } from "@/lib/sections";

const sec = PORTFOLIO_SECTIONS[1];

export const metadata: Metadata = {
  title: sec.title,
  description: sec.description,
};

export default function AboutPage() {
  return <h1>{sec.title}</h1>;
}
