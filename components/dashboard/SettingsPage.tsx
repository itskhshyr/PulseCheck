"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BellRing, Check, CreditCard, ImagePlus, Palette, Settings2, UserRound } from "lucide-react";

type SettingsTab = "Account" | "Notifications" | "Billing" | "Appearance";
type Preferences = { email: boolean; auditAlerts: boolean; weekly: boolean };

const tabs: { label: SettingsTab; icon: typeof UserRound }[] = [
  { label: "Account", icon: UserRound },
  { label: "Notifications", icon: BellRing },
  { label: "Billing", icon: CreditCard },
  { label: "Appearance", icon: Palette },
];

function Toggle({ label, enabled, onToggle }: { label: string; enabled: boolean; onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <button type="button" role="switch" aria-checked={enabled} aria-label={label} onClick={onToggle} className={`relative h-6 w-11 shrink-0 rounded-full transition ${enabled ? "bg-indigo-600" : "bg-slate-300"}`}>
        <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${enabled ? "left-6" : "left-1"}`} />
      </button>
    </div>
  );
}

function AccountSettings({ preferences, togglePreference }: { preferences: Preferences; togglePreference: (key: keyof Preferences) => void }) {
  const [name, setName] = useState("Khashayar Ramezani");
  const [email, setEmail] = useState("khashayar@example.com");
  const [saved, setSaved] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);

  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);

  return (
    <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
      <form onSubmit={(event) => { event.preventDefault(); setSaved(true); }} className="rounded-2xl border border-indigo-50 bg-white p-5 shadow-[0_8px_30px_-24px_rgba(49,46,129,0.35)] sm:p-6">
        <div className="grid gap-6 sm:grid-cols-[130px_1fr] sm:gap-7">
          <div className="flex flex-row items-center gap-4 sm:flex-col sm:items-center sm:pt-1">
            <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-full border-4 border-indigo-50 bg-gradient-to-br from-indigo-100 to-blue-200 text-indigo-600 sm:h-24 sm:w-24">
              {photo ? <Image src={photo} alt="Profile preview" width={96} height={96} unoptimized className="h-full w-full object-cover" /> : <UserRound size={42} strokeWidth={1.5} />}
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-indigo-100 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-indigo-50">
              <ImagePlus size={15} />Change Photo
              <input type="file" accept="image/*" className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; if (file) setPhoto(URL.createObjectURL(file)); }} />
            </label>
          </div>
          <div className="space-y-4">
            <label className="block space-y-1.5"><span className="text-xs font-semibold text-slate-700">Full Name</span><input value={name} onChange={(event) => { setName(event.target.value); setSaved(false); }} className="h-11 w-full rounded-xl border border-indigo-100 bg-white px-3 text-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100" /></label>
            <label className="block space-y-1.5"><span className="text-xs font-semibold text-slate-700">Email</span><input type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSaved(false); }} className="h-11 w-full rounded-xl border border-indigo-100 bg-white px-3 text-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100" /></label>
            <div className="flex items-center gap-3 pt-1"><button type="submit" className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700">{saved && <Check size={16} />}Save Changes</button>{saved && <span role="status" className="text-xs text-emerald-600">Saved locally</span>}</div>
          </div>
        </div>
      </form>

      <section className="rounded-2xl border border-indigo-50 bg-white p-5 shadow-[0_8px_30px_-24px_rgba(49,46,129,0.35)] sm:p-6">
        <h2 className="mb-3 font-bold text-slate-900">Preferences</h2>
        <Toggle label="Email notifications" enabled={preferences.email} onToggle={() => togglePreference("email")} />
        <Toggle label="Audit completion alerts" enabled={preferences.auditAlerts} onToggle={() => togglePreference("auditAlerts")} />
        <Toggle label="Weekly summary" enabled={preferences.weekly} onToggle={() => togglePreference("weekly")} />
      </section>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("Account");
  const [preferences, setPreferences] = useState<Preferences>({ email: true, auditAlerts: true, weekly: true });
  const togglePreference = (key: keyof Preferences) => setPreferences((current) => ({ ...current, [key]: !current[key] }));

  return (
    <main className="mx-auto max-w-[1440px] p-4 sm:p-6 lg:p-8">
      <header className="flex items-center justify-between border-b border-indigo-100 pb-4">
        <div><h1 className="text-xl font-bold tracking-tight sm:text-2xl">Settings</h1><p className="mt-1 text-xs text-slate-500 sm:text-sm">Manage your account and preferences.</p></div>
        <button type="button" aria-label="Settings options" className="grid h-10 w-10 place-items-center rounded-xl border border-indigo-100 bg-white text-indigo-600 shadow-sm"><Settings2 size={18} /></button>
      </header>

      <nav aria-label="Settings sections" className="mt-4 flex gap-1 overflow-x-auto rounded-xl border border-indigo-50 bg-white/70 p-1.5">
        {tabs.map(({ label, icon: Icon }) => <button key={label} type="button" onClick={() => setActiveTab(label)} aria-current={activeTab === label ? "page" : undefined} className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition sm:px-4 sm:text-sm ${activeTab === label ? "bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-100" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`}><Icon size={15} />{label}</button>)}
      </nav>

      <div className="mt-4">
        {activeTab === "Account" && <AccountSettings preferences={preferences} togglePreference={togglePreference} />}
        {activeTab === "Notifications" && <section className="max-w-2xl rounded-2xl border border-indigo-50 bg-white p-5 shadow-sm sm:p-6"><h2 className="font-bold">Notification preferences</h2><p className="mt-1 text-sm text-slate-500">Choose which updates you would like to receive.</p><div className="mt-4 divide-y divide-slate-100"><Toggle label="Email notifications" enabled={preferences.email} onToggle={() => togglePreference("email")} /><Toggle label="Audit completion alerts" enabled={preferences.auditAlerts} onToggle={() => togglePreference("auditAlerts")} /><Toggle label="Weekly summary" enabled={preferences.weekly} onToggle={() => togglePreference("weekly")} /></div></section>}
        {activeTab === "Billing" && <section className="max-w-2xl rounded-2xl border border-indigo-50 bg-white p-5 shadow-sm sm:p-6"><h2 className="font-bold">Current plan</h2><div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-indigo-50/70 p-4"><div><p className="font-semibold">Free plan</p><p className="mt-1 text-xs text-slate-500">Basic website audits</p></div><button type="button" className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white">Explore plans</button></div></section>}
        {activeTab === "Appearance" && <section className="max-w-2xl rounded-2xl border border-indigo-50 bg-white p-5 shadow-sm sm:p-6"><h2 className="font-bold">Appearance</h2><p className="mt-1 text-sm text-slate-500">Choose how PulseCheck looks on this device.</p><div className="mt-4 grid grid-cols-2 gap-3"><button type="button" className="rounded-xl border-2 border-indigo-500 bg-indigo-50 p-4 text-sm font-semibold text-indigo-700">Light</button><button type="button" className="rounded-xl border border-slate-200 p-4 text-sm font-semibold text-slate-500">Dark · coming soon</button></div></section>}
      </div>
    </main>
  );
}


