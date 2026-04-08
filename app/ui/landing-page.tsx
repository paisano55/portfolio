"use client";

import Link from "next/link";

type SocialLink = {
  label: string;
  href: string;
  detail: string;
  className: string;
  textColor: string;
};

type LandingPageProps = {
  caveatClassName: string;
  socialLinks: readonly SocialLink[];
};

const careerEntries = [
  {
    title: "WEMADE",
    role: "Software Engineer",
    period: "Mar 2023 - Mar 2025",
  },
  {
    title: "Rainbow Brain",
    role: "SWE Intern",
    period: "Sep 2022 - Feb 2023",
  },
] as const;

const schoolEntries = [
  {
    title: "KAIST",
    lineOne: "School of Computing",
    lineTwo: "Double Major in Business and Technology Management",
    period: "Mar 2021 - Present",
  },
] as const;

export default function LandingPage({
  caveatClassName,
  socialLinks,
}: LandingPageProps) {
  return (
    <main
      className="site-scroll relative isolate h-dvh overflow-y-auto overflow-x-hidden text-[#101113]"
      style={{
        background:
          "radial-gradient(circle at top left, rgba(255,255,255,0.95) 0%, rgba(247,248,250,0.92) 22%, rgba(240,244,248,0.88) 54%, rgba(232,237,244,0.86) 100%), linear-gradient(180deg, #fbfcfd 0%, #f4f6f9 24%, #eef2f6 58%, #e8edf3 100%)",
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">
        <header className="sticky top-0 z-30 py-4">
          <div className="flex min-h-[1.75rem] w-full items-center justify-between rounded-full border border-white/80 bg-[rgb(244_245_247_/_0.62)] px-5 shadow-[0_16px_40px_rgba(156,166,180,0.1)] backdrop-blur-xl">
            <Link
              href="/"
              className={`${caveatClassName} px-1 text-[1.5rem] font-normal tracking-[0.04em] text-[#4e5560]`}
            >
              kimhm.in
            </Link>
          </div>
        </header>

        <section className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-36 top-36 h-[24rem] w-[24rem] rounded-full bg-[#dde6f2]/38 blur-[110px]"
          />
          <div className="flex min-h-[calc(100dvh-7.2rem)] items-center pb-10 pt-6">
            <div className="max-w-5xl">
              <h1
                className="text-[clamp(3.75rem,11vw,8.75rem)] font-semibold leading-[0.84] text-[#090a0c]"
                style={{ letterSpacing: "-0.08em" }}
              >
                Hyunmin
                <br />
                Kim
              </h1>
              <p className="mt-6 max-w-xl text-[clamp(1rem,2.4vw,1.22rem)] leading-8 text-[#4c535d]">
                Hi, Nice to meet you.
                <br />
                This page is under construction.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-nowrap">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: link.textColor }}
                    className={`group flex min-h-[88px] flex-1 items-center justify-between rounded-[28px] px-6 py-5 transition-all duration-300 hover:-translate-y-0.5 sm:min-w-[22rem] ${link.className}`}
                  >
                    <div>
                      <div className="text-2xl font-semibold tracking-[-0.05em]">
                        {link.label}
                      </div>
                      <div className="mt-1 whitespace-nowrap text-sm uppercase tracking-[0.22em] opacity-80">
                        {link.detail}
                      </div>
                    </div>
                    <span className="text-3xl transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-10 pb-24 pt-2">
          <div className="max-w-3xl space-y-10 border-t border-white/70 pt-10">
            <div>
              <h2 className="pt-8 font-mono text-lg uppercase tracking-[0.22em] text-[#6c7380] sm:text-[1.4rem]">
                Career
              </h2>
              <div className="mt-5 space-y-6">
                {careerEntries.map((entry) => (
                  <div
                    key={`${entry.title}-${entry.period}`}
                    className="rounded-[28px] border border-white/70 bg-white/45 px-6 py-6 shadow-[0_18px_40px_rgba(149,160,176,0.08)] backdrop-blur-sm"
                  >
                    <p className="text-2xl font-semibold tracking-[-0.04em] text-[#101113]">
                      {entry.title}
                    </p>
                    <p className="mt-2 text-lg text-[#3f4650]">{entry.role}</p>
                    <p className="mt-1 font-mono text-sm uppercase tracking-[0.22em] text-[#7a828e]">
                      {entry.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-mono text-lg uppercase tracking-[0.22em] text-[#6c7380] sm:text-[1.4rem]">
                School
              </h2>
              <div className="mt-5 space-y-6">
                {schoolEntries.map((entry) => (
                  <div
                    key={`${entry.title}-${entry.period}`}
                    className="rounded-[28px] border border-white/70 bg-white/45 px-6 py-6 text-[#3f4650] shadow-[0_18px_40px_rgba(149,160,176,0.08)] backdrop-blur-sm"
                  >
                    <p className="text-2xl font-semibold tracking-[-0.04em] text-[#101113]">
                      {entry.title}
                    </p>
                    <p className="mt-2 text-lg">{entry.lineOne}</p>
                    <p className="text-lg">{entry.lineTwo}</p>
                    <p className="mt-1 font-mono text-sm uppercase tracking-[0.22em] text-[#7a828e]">
                      {entry.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
