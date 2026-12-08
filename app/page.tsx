import { AuditForm } from "@/components/AuditForm";
import { Mail } from "lucide-react";

import { FaLinkedin, FaTelegram } from "react-icons/fa6";

const features = [
  { icon: "âœ£", title: "Performance", detail: "Core Web Vitals" },
  { icon: "âš", title: "Accessibility", detail: "Inclusive for all" },
  { icon: "âŒ•", title: "SEO", detail: "Get discovered" },
  { icon: "ï¼…", title: "Best Practices", detail: "Follow standards" },
];

function PulseMark() {
  return (
    <svg
      viewBox="0 0 48 40"
      aria-hidden="true"
      className="h-9 w-11 text-indigo-600"
    >
      <path
        d="M2 21h8l4-12 6 25 6-30 6 29 5-14 4 7h5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </svg>
  );
}

function AuditPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-[360px] w-full max-w-[410px] items-center justify-center sm:h-[420px]"
    >
      <div className="absolute right-0 top-8 h-72 w-72 rounded-full bg-indigo-200/50 blur-3xl" />
      <div className="absolute right-2 top-12 h-72 w-72 rotate-12 rounded-[45%] bg-gradient-to-br from-indigo-100 to-blue-200/70" />
      <div className="relative w-[260px] -rotate-6 overflow-hidden rounded-3xl border border-white bg-white shadow-[0_25px_70px_-20px_rgba(67,56,202,0.3)] sm:w-[290px]">
        <div className="flex h-12 items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 px-5">
          <i className="h-2.5 w-2.5 rounded-full bg-white/90" />
          <i className="h-2.5 w-2.5 rounded-full bg-white/75" />
          <i className="h-2.5 w-2.5 rounded-full bg-white/60" />
        </div>
        <div className="grid grid-cols-[1.15fr_.85fr] gap-3 p-5">
          <div className="flex flex-col items-center rounded-2xl bg-slate-50 p-3">
            <div
              className="relative grid h-32 w-32 place-items-center rounded-full"
              style={{
                background:
                  "conic-gradient(#31cba2 0deg 275deg, #e8eaff 275deg 360deg)",
              }}
            >
              <div className="grid h-[106px] w-[106px] place-items-center rounded-full bg-white text-3xl font-bold text-slate-900">
                96
              </div>
            </div>
            <span className="mt-2 text-sm font-semibold text-slate-700">
              Performance
            </span>
            <div className="mt-4 w-full space-y-2">
              <div className="h-2.5 w-4/5 rounded-full bg-indigo-300" />
              <div className="h-2.5 w-3/5 rounded-full bg-indigo-200" />
              <div className="h-2.5 w-full rounded-full bg-indigo-100" />
            </div>
          </div>
          <div className="flex flex-col justify-center gap-3 rounded-2xl bg-slate-50 p-3">
            <div className="h-3 w-4/5 rounded-full bg-indigo-100" />
            <div className="h-3 w-3/5 rounded-full bg-indigo-100" />
            <div className="h-3 w-2/3 rounded-full bg-indigo-100" />
            <svg viewBox="0 0 120 70" className="mt-5 w-full text-indigo-500">
              <path
                d="m4 55 20-18 18 10 20-27 18 15 18-20 18 4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="4"
              />
              <path d="M4 64h112" stroke="#e0e7ff" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute bottom-12 right-6 grid h-12 w-12 place-items-center rounded-full border-4 border-white bg-indigo-600 text-xl text-white shadow-lg">
        ÏŸ
      </div>
    </div>
  );
}

function FeatureCards() {
  return (
    <section
      aria-label="Audit features"
      className="grid grid-cols-2 gap-3  px-5 pb-8 sm:grid-cols-4 sm:gap-5 sm:px-10 sm:pb-10"
    >
      {features.map((feature) => (
        <article
          key={feature.title}
          className="flex min-h-32 flex-col items-center justify-center rounded-2xl border border-indigo-50 bg-white/80 px-3 py-5 text-center shadow-[0_8px_25px_-20px_rgba(49,46,129,0.4)]"
        >
          <span className="mb-2 grid h-12 w-12 place-items-center rounded-full bg-indigo-50 text-2xl font-semibold text-indigo-600">
            {feature.icon}
          </span>
          <h2 className="font-semibold text-slate-900">{feature.title}</h2>
          <p className="mt-0.5 text-sm text-slate-500">{feature.detail}</p>
        </article>
      ))}
    </section>
  );
}

export default function Home() {
  return (
    <main className="mx-auto  w-full max-w-6xl overflow-hidden rounded-[32px] border border-indigo-100 bg-white text-slate-900 shadow-[0_20px_80px_-45px_rgba(67,56,202,0.35)]">
      <div className="overflow-hidden rounded-[30px] bg-[radial-gradient(ellipse_at_85%_40%,rgba(199,210,254,0.68),transparent_42%),linear-gradient(120deg,#f7f8ff_0%,#eef1ff_55%,#e4eaff_100%)]">
        <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 sm:px-10 sm:py-6">
          <a
            href="#home"
            className="flex items-center gap-2 text-xl font-bold tracking-tight"
          >
            <PulseMark />
            PulseCheck
          </a>
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 text-sm font-medium text-slate-700 sm:flex"
          >
            <a href="#features" className="transition hover:text-indigo-600">
              Features
            </a>
            <a href="#pricing" className="transition hover:text-indigo-600">
              Pricing
            </a>
            <a href="#faq" className="transition hover:text-indigo-600">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/auth/login"
              className="rounded-xl border border-indigo-100 bg-white/80 px-3 py-2 text-sm font-semibold shadow-sm sm:px-5"
            >
              Sign In
            </a>
            <a
              href="#audit"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-300/50 transition hover:bg-indigo-700 sm:px-5"
            >
              Get Started
            </a>
          </div>
        </header>
        <section
          id="home"
          className="mx-auto grid max-w-5xl items-center gap-0 px-5 pb-8 pt-5 sm:grid-cols-[1.15fr_.85fr] sm:px-10 sm:pb-10 sm:pt-8"
        >
          <div className="relative z-10">
            <h1 className="max-w-xl text-4xl leading-[1.08] font-bold tracking-tight text-slate-950 sm:text-[54px]">
              Analyze. Improve.
              <br />
              Stay Ahead.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
              A modern platform to monitor your website&apos;s performance,
              accessibility and SEO â€” all in one place.
            </p>
            <div id="audit" className="mt-6">
              <AuditForm />
            </div>
            <div className="mt-5">
              <p className="text-sm font-medium text-slate-700">
                Designed &amp; developed by Khashayar Ramezani
              </p>
              <div
                aria-label="Contact Khashayar Ramezani"
                className="mt-3 flex items-center gap-3"
              >
                <a
                  href="https://www.linkedin.com/"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-indigo-100 bg-white/80 text-indigo-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                >
                  <FaLinkedin size={19} aria-hidden="true" />
                </a>
                <a
                  href="mailto:"
                  aria-label="Email"
                  title="Email"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-indigo-100 bg-white/80 text-indigo-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                >
                  <Mail size={19} />
                </a>
                <a
                  href="https://t.me/"
                  aria-label="Telegram"
                  title="Telegram"
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-indigo-100 bg-white/80 text-indigo-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                >
                  <FaTelegram size={19} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <AuditPreview />
        </section>
      </div>
      <div
        id="features"
        className="bg-gradient-to-b from-white to-indigo-50/30 pt-1"
      >
        <FeatureCards />
      </div>
    </main>
  );
}
