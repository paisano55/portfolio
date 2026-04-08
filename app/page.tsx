import { Caveat } from "next/font/google";
import LandingPage from "./ui/landing-page";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400"],
});

const socialLinks = [
  {
    label: "GitHub",
    href: process.env.PORTFOLIO_GITHUB_URL ?? "https://github.com/",
    detail: "Code and experiments",
    className:
      "bg-[#111111] shadow-[0_22px_50px_rgba(17,17,17,0.24)] hover:bg-[#202020]",
    textColor: "#f8f8f6",
  },
  {
    label: "LinkedIn",
    href: process.env.PORTFOLIO_LINKEDIN_URL ?? "https://www.linkedin.com/",
    detail: "Career and network",
    className:
      "border border-[#d6dbe4] bg-white text-[#111111] shadow-[0_22px_50px_rgba(132,144,160,0.18)] hover:bg-[#f6f7f9]",
    textColor: "#111111",
  },
] as const;

export default function Home() {
  return (
    <LandingPage
      caveatClassName={caveat.className}
      socialLinks={socialLinks}
    />
  );
}
