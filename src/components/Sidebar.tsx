"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PARTS, SUBJECTS, slug, type Subject } from "@/data/subjects";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { AUTHOR, bugUrl } from "@/data/site";

const item = (active: boolean) =>
  `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
    active ? "bg-accent-soft text-accent" : "text-muted hover:bg-surface-2 hover:text-foreground"
  }`;

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const under = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const activePart = SUBJECTS.find((s) => under(`/${slug(s.code)}`))?.part;
  // Only the part being viewed is open by default; a heading click overrides that.
  const [overrides, setOverrides] = useState<Map<number, boolean>>(() => new Map());
  // Opening a subject always shows its part, even if that part was collapsed by hand earlier.
  const [seenPart, setSeenPart] = useState(activePart);
  if (seenPart !== activePart) {
    setSeenPart(activePart);
    if (activePart !== undefined && overrides.has(activePart)) {
      const next = new Map(overrides);
      next.delete(activePart);
      setOverrides(next);
    }
  }
  const isOpen = (part: number) => overrides.get(part) ?? part === activePart;
  const toggle = (part: number) => setOverrides((prev) => new Map(prev).set(part, !isOpen(part)));

  function SubjectLink({ s }: { s: Subject }) {
    const href = `/${slug(s.code)}`;
    const active = under(href);
    return (
      <>
        <Link href={href} onClick={onNavigate} className={item(active)}>
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[10px] font-semibold ${
              active ? "bg-accent text-white" : s.ready ? "bg-accent-soft text-accent" : "border border-line bg-surface-2"
            }`}
          >
            {s.code.slice(-3)}
          </span>
          <span className="min-w-0">
            <span className="block">{s.code}</span>
            <span className="block truncate text-xs font-normal text-muted">{s.name}</span>
          </span>
        </Link>
        {active && s.ready && (
          <div className="mb-1 ml-[1.6rem] flex flex-col border-l border-line pl-3">
            {[
              ["Overview", href],
              ["Notes", `${href}/notes/1`],
              ["Key terms", `${href}/terms`],
              ["Resources", `${href}#resources`],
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
        )}
      </>
    );
  }

  return (
    <nav className="-mx-1 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-1 pb-4">
      <Link href="/" onClick={onNavigate} className={item(pathname === "/")}>
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface-2 text-xs">⌂</span>
        Home
      </Link>
      <Link href="/contribute" onClick={onNavigate} className={item(pathname === "/contribute")}>
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface-2 text-xs">+</span>
        Contribute
      </Link>
      {PARTS.map(({ part, subjects }) => {
        const open = isOpen(part);
        return (
          <div key={part} className="mt-2">
            <button
              type="button"
              onClick={() => toggle(part)}
              aria-expanded={open}
              className="flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-1.5 text-[11px] font-semibold tracking-wide text-muted uppercase transition hover:text-foreground"
            >
              <span>Part {part}</span>
              <span className="text-[10px] font-normal normal-case">
                {subjects.length} {open ? "▾" : "▸"}
              </span>
            </button>
            {open && (
              <div className="mt-1 flex flex-col gap-1">
                {subjects.map((s) => (
                  <SubjectLink key={s.code} s={s} />
                ))}
              </div>
            )}
          </div>
        );
      })}
      <a
        href={bugUrl(pathname)}
        target="_blank"
        rel="noreferrer"
        className="mt-4 rounded-md px-3 py-1.5 text-xs text-muted transition hover:text-foreground"
      >
        Report a problem ↗
      </a>
      <p className="mt-auto px-3 pt-6 text-xs text-muted">
        Made by{" "}
        <a href={AUTHOR.url} target="_blank" rel="noreferrer" className="font-semibold text-accent hover:underline">
          {AUTHOR.name}
        </a>
      </p>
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
      {/* Desktop: fixed column; the subject list scrolls on its own. */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-surface px-4 pt-6 lg:flex">
        <div className="mb-6 flex items-center justify-between px-2">
          <Brand />
          <ThemeToggle />
        </div>
        <NavLinks />
      </aside>

      {/* Mobile: top bar + drawer */}
      <header className="relative z-30 flex items-center justify-between border-b border-line bg-surface px-4 py-3 lg:hidden">
        <Brand />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-sm font-medium"
        >
          Menu
          </button>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="absolute inset-0 bg-black/40" />
          <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-surface px-4 pt-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between px-3">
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
