"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

export function ExperienceSection() {
  const { locale, t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(
    portfolioData.experience[0]?.id ?? null
  );

  return (
    <section
      id="experience"
      className="relative z-10 border-t border-white/[0.08] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#c8ff00]">
              02 // {locale === "id" ? "PENGALAMAN" : "EXPERIENCE"}
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight text-white sm:text-4xl">
              {locale === "id" ? "Rekam Jejak & Peran" : "Career & Roles"}
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-500">
            {locale === "id"
              ? "Klik baris untuk melihat detail kontribusi"
              : "Click a row to inspect details"}
          </p>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {portfolioData.experience.map((exp) => {
            const isOpen = expandedId === exp.id;
            return (
              <div key={exp.id} className="group">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : exp.id)}
                  className="grid w-full grid-cols-1 items-center gap-3 py-6 text-left transition-colors hover:bg-white/[0.015] md:grid-cols-12 md:px-3"
                >
                  <span className="font-mono text-xs text-zinc-500 md:col-span-3">
                    {exp.period}
                  </span>
                  <div className="md:col-span-5">
                    <h3 className="text-lg font-medium text-white transition-colors group-hover:text-[#c8ff00]">
                      {t(exp.role)}
                    </h3>
                    <p className="text-sm text-zinc-400">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <div className="flex items-center justify-between md:col-span-4 md:justify-end md:gap-4">
                    <span className="rounded-full border border-white/10 bg-[#111114] px-3 py-1 font-mono text-[11px] text-zinc-300">
                      {t(exp.type)}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#c8ff00]" : ""
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 pb-7 pt-1 md:grid-cols-12 md:px-3">
                        <div className="hidden md:col-span-3 md:block" />
                        <div className="space-y-4 md:col-span-9">
                          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                            {t(exp.description)}
                          </p>
                          <ul className="space-y-2">
                            {exp.highlights[locale].map((item, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm text-zinc-400"
                              >
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#c8ff00]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {exp.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-white/[0.08] bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
