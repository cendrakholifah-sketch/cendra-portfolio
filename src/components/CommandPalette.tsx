"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Hash,
  Search,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { locale, toggleLocale } = useLanguage();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const actions = [
    {
      id: "nav-profile",
      group: locale === "id" ? "Navigasi" : "Navigation",
      label: locale === "id" ? "01. Profil & Biodata" : "01. Profile & Dossier",
      icon: Hash,
      onRun: () => {
        document.getElementById("profile")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "nav-experience",
      group: locale === "id" ? "Navigasi" : "Navigation",
      label: locale === "id" ? "02. Pengalaman Kerja" : "02. Experience",
      icon: Hash,
      onRun: () => {
        document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "nav-projects",
      group: locale === "id" ? "Navigasi" : "Navigation",
      label: locale === "id" ? "03. Daftar Project" : "03. Selected Works",
      icon: Hash,
      onRun: () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "nav-contact",
      group: locale === "id" ? "Navigasi" : "Navigation",
      label: locale === "id" ? "04. Kontak & Kolaborasi" : "04. Contact & Collaborate",
      icon: Hash,
      onRun: () => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "act-lang",
      group: locale === "id" ? "Aksi" : "Actions",
      label:
        locale === "id"
          ? "Ganti Bahasa ke English (EN)"
          : "Switch Language to Bahasa Indonesia (ID)",
      icon: Globe,
      onRun: () => {
        toggleLocale();
        onClose();
      },
    },
    {
      id: "act-email",
      group: locale === "id" ? "Aksi" : "Actions",
      label:
        locale === "id"
          ? `Salin Email (${portfolioData.contact.email})`
          : `Copy Email (${portfolioData.contact.email})`,
      icon: copied ? Check : Copy,
      onRun: async () => {
        try {
          await navigator.clipboard.writeText(portfolioData.contact.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        } catch {
          onClose();
        }
      },
    },
    ...portfolioData.contact.socials.map((s) => ({
      id: `soc-${s.name}`,
      group: locale === "id" ? "Media Sosial" : "Socials",
      label: `${s.name} (${s.handle})`,
      icon: ArrowUpRight,
      onRun: () => {
        window.open(s.url, "_blank", "noopener,noreferrer");
        onClose();
      },
    })),
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#111114] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-zinc-500" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === "id"
                    ? "Ketik tujuan atau aksi..."
                    : "Type a command or section..."
                }
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1 text-zinc-500 hover:bg-white/5 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-zinc-500">
                  {locale === "id" ? "Tidak ditemukan." : "No results found."}
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.onRun}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-[#c8ff00]" />
                        <span>{item.label}</span>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
