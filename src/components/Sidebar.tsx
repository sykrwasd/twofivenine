"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SUBJECTS, slug } from "@/data/subjects";
import Logo from "@/components/Logo";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const item = (href: string, active: boolean) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
      active ? "bg-accent-soft text-accent" : "text-muted hover:bg-surface-2 hover:text-foreground"
    }`;

  return (
    <nav className="flex flex-col gap-1">
      <Link href="/" onClick={onNavigate} className={item("/", pathname === "/")}>
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface-2 text-xs">⌂</span>
        Home
      </Link>
      <p className="mt-5 mb-1 px-3 text-[11px] font-semibold tracking-wide text-muted uppercase">Subjects</p>
      {SUBJECTS.map((s) => {
        const href = `/${slug(s.code)}`;
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return [
          <Link key={s.code} href={href} onClick={onNavigate} className={item(href, active)}>
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[10px] font-semibold ${
                active ? "bg-accent text-white" : "border border-line bg-surface-2"
              }`}
            >
              {s.code.slice(-3)}
            </span>
            <span className="min-w-0">
              <span className="block">{s.code}</span>
              {s.name && <span className="block truncate text-xs font-normal text-muted">{s.name}</span>}
            </span>
          </Link>,
          active && s.ready && (
            <div key={`${s.code}-sub`} className="mb-1 ml-[1.6rem] flex flex-col border-l border-line pl-3">
              {[
                ["Overview", href],
                ["Notes", `${href}/notes/1`],
                ["Key terms", `${href}/terms`],
                ["Previous tries", `${href}/history`],
              ].map(([label, to]) => {
                const here = label === "Notes" ? pathname.startsWith(`${href}/notes`) : pathname === to;
                return (
                  <Link
                    key={label}
                    href={to}
                    onClick={onNavigate}
                    className={`rounded-md px-2 py-1.5 text-[13px] transition ${here ? "font-semibold text-accent" : "text-muted hover:text-foreground"}`}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          ),
        ];
      })}
    </nav>
  );
}

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-base font-semibold tracking-tight">
      <Logo size={28} />
      <span>
        TWOFIVE<span className="text-accent">NINE</span>
      </span>
    </Link>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop: fixed column */}
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-line bg-surface px-4 py-6 lg:flex">
        <div className="mb-8 px-2">
          <Brand />
        </div>
        <NavLinks />
      </aside>

      {/* Mobile: top bar + drawer */}
      <header className="relative z-30 flex items-center justify-between border-b border-line bg-surface px-4 py-3 lg:hidden">
        <Brand />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-sm font-medium"
        >
          Menu
        </button>
      </header>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="absolute inset-0 bg-black/40" />
          <aside className="absolute inset-y-0 left-0 flex w-64 flex-col bg-surface px-4 py-6 shadow-xl">
            <div className="mb-8 flex items-center justify-between px-3">
              <Brand />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="text-muted">
                ✕
              </button>
            </div>
            <NavLinks onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
