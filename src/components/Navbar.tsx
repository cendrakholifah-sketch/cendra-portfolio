"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Command, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { locale, setLocale } = useLanguage();
  const [timeStr, setTimeStr] = useState("--:--:--");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setTimeStr(`${formatted} WIB`);
      } catch {
        setTimeStr("UTC+7");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const navItems = [
    { href: "#profile", label: locale === "id" ? "Profil" : "Profile", num: "01" },
    { href: "#experience", label: locale === "id" ? "Pengalaman" : "Experience", num: "02" },
    { href: "#projects", label: locale === "id" ? "Karya" : "Works", num: "03" },
    { href: "#contact", label: locale === "id" ? "Kontak" : "Contact", num: "04" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#09090b]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="font-mono text-sm font-semibold tracking-tight text-white transition-colors hover:text-[#c8ff00]"
          >
            {portfolioData.identity.monogram}
          </a>
          <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
          <span className="hidden font-mono text-[11px] tracking-wider text-zinc-500 sm:inline-block">
            {timeStr}
          </span>
        </div>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 text-xs font-medium tracking-wide text-zinc-400 transition-colors hover:text-white"
            >
              <span className="font-mono text-[10px] text-zinc-600 transition-colors group-hover:text-[#c8ff00]">
                {item.num}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            className="relative flex items-center rounded-full border border-white/10 bg-[#111114] p-0.5"
            role="group"
            aria-label="Language switch"
          >
            {(["id", "en"] as const).map((lang) => {
              const active = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  className={`relative z-10 rounded-full px-2.5 py-1 font-mono text-[11px] uppercase transition-colors ${
                    active ? "text-[#09090b] font-semibold" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#c8ff00]"
                    />
                  )}
                  {lang}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#111114] px-3 py-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/25 hover:text-white sm:flex"
            title="Command Palette (Ctrl+K / Cmd+K)"
          >
            <Command className="h-3 w-3 text-[#c8ff00]" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#111114] text-zinc-300 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#09090b] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-white/[0.05] pb-2 text-sm text-zinc-300"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#c8ff00]">{item.num}</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommand();
              }}
              className="mt-1 flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#111114] py-2 font-mono text-xs text-zinc-300"
            >
              <Command className="h-3.5 w-3.5 text-[#c8ff00]" />
              <span>{locale === "id" ? "Buka Navigasi Cepat" : "Open Quick Palette"}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
