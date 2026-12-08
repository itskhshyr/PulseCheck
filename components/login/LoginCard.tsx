"use client";

import { useState } from "react";
import { Activity, LockKeyhole, Mail, UserRound } from "lucide-react";
import { SiGithub, SiGoogle } from "react-icons/si";

type AuthMode = "login" | "signup";

function PulseLogo() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-14 w-14 place-items-center rounded-full border border-indigo-100 bg-white text-indigo-600 shadow-[0_8px_24px_-12px_rgba(79,70,229,0.5)]">
        <Activity size={34} strokeWidth={2.4} />
      </span>
      <span className="text-xl font-bold tracking-tight text-slate-950">
        PulseCheck
      </span>
    </div>
  );
}

function Field({
  label,
  type,
  placeholder,
  icon,
}: {
  label: string;
  type: string;
  placeholder: string;
  icon: "email" | "password" | "name";
}) {
  const Icon =
    icon === "email" ? Mail : icon === "name" ? UserRound : LockKeyhole;
  return (
    <label className="flex h-12 items-center gap-3 rounded-xl border border-indigo-100 bg-white/80 px-3.5 text-slate-500 shadow-sm transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-100">
      <Icon size={18} aria-hidden="true" />
      <span className="sr-only">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        autoComplete={
          icon === "email"
            ? "email"
            : icon === "name"
            ? "name"
            : "current-password"
        }
        className="h-full min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
      />
    </label>
  );
}

export default function LoginCard() {
  const [mode, setMode] = useState<AuthMode>("login");
  const isLogin = mode === "login";

  return (
    <section className="grid min-h-[620px] w-full max-w-5xl overflow-hidden rounded-[30px] border border-white/80 bg-white/75 shadow-[0_28px_100px_-38px_rgba(49,46,129,0.3)] backdrop-blur sm:grid-cols-[0.95fr_1.05fr]">
      <aside
        aria-label="PulseCheck brand"
        className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-50 via-indigo-100 to-blue-200 sm:flex sm:items-center sm:justify-center"
      >
        <div className="absolute -left-28 -top-20 h-[460px] w-[460px] rounded-full bg-violet-300/25" />
        <div className="absolute -left-36 top-20 h-[390px] w-[520px] -rotate-12 rounded-[45%] bg-gradient-to-br from-indigo-300/80 to-blue-400/65" />
        <div className="absolute -left-48 top-36 h-[320px] w-[550px] -rotate-12 rounded-[45%] bg-gradient-to-br from-indigo-500/65 to-blue-500/45" />
        <svg
          viewBox="0 0 520 140"
          className="relative z-10 w-[110%] text-white/65"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 72h158l24-2 17-18 16 49 28-92 30 112 22-60 17 11h208"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="absolute bottom-8 left-8 z-10 max-w-xs text-sm leading-6 text-indigo-950/65">
          <p className="font-semibold text-indigo-950">
            A healthier website starts here.
          </p>
          <p>Keep your performance in peak condition.</p>
        </div>
      </aside>

      <div className="flex items-center justify-center bg-[radial-gradient(ellipse_at_80%_10%,rgba(224,231,255,0.55),transparent_45%),linear-gradient(145deg,#fff,#f8f9ff)] px-6 py-10 sm:px-10 lg:px-14">
        <div className="w-full max-w-sm">
          <div className="mb-7 flex justify-center sm:justify-start">
            <PulseLogo />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            {isLogin ? "Welcome Back" : "Create your account"}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {isLogin
              ? "Sign in to your account to continue"
              : "Get started with your free PulseCheck account"}
          </p>

          <form
            className="mt-7 space-y-3"
            onSubmit={(event) => event.preventDefault()}
          >
            {!isLogin && (
              <Field
                label="Full name"
                type="text"
                placeholder="Full name"
                icon="name"
              />
            )}
            <Field
              label="Email address"
              type="email"
              placeholder="Email address"
              icon="email"
            />
            <Field
              label="Password"
              type="password"
              placeholder="Password"
              icon="password"
            />
            {isLogin && (
              <div className="flex justify-end pt-0.5">
                <button
                  type="button"
                  className="text-xs font-medium text-indigo-600 transition hover:text-indigo-800"
                >
                  Forgot password?
                </button>
              </div>
            )}
            <button
              type="submit"
              className="h-12 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-semibold text-white shadow-lg shadow-indigo-300/40 transition hover:brightness-105 focus:outline-none focus:ring-4 focus:ring-indigo-200"
            >
              {isLogin ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
            <span className="h-px flex-1 bg-indigo-100" />
            or continue with
            <span className="h-px flex-1 bg-indigo-100" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-indigo-100 bg-white/70 text-sm font-medium text-slate-700 transition hover:bg-white hover:shadow-sm"
            >
              <SiGoogle size={17} className="text-[#4285F4]" aria-hidden="true" />
              Google
            </button>
            <button
              type="button"
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-indigo-100 bg-white/70 text-sm font-medium text-slate-700 transition hover:bg-white hover:shadow-sm"
            >
              <SiGithub size={18} aria-hidden="true" />
              GitHub
            </button>
          </div>
          <p className="mt-7 text-center text-xs text-slate-500">
            {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => setMode(isLogin ? "signup" : "login")}
              className="font-semibold text-indigo-600 transition hover:text-indigo-800"
            >
              {isLogin ? "Create account" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}



