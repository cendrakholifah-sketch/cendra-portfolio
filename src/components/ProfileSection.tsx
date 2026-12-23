"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

export function ProfileSection() {
  const { locale, t } = useLanguage();
  const { biodata } = portfolioData;

  return (
    <section
      id="profile"
      className="relative z-10 border-t border-white/[0.08] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#c8ff00]">
              01 // {locale === "id" ? "PROFIL & BIODATA" : "PROFILE & DOSSIER"}
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight text-white sm:text-4xl">
              {t(biodata.sectionTitle)}
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-500">
            {locale === "id"
              ? "Ringkasan latar belakang & kapabilitas"
              : "Background & technical capabilities"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Narrative + Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {biodata.bioParagraphs[locale].map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Capability Matrix */}
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
              {biodata.capabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/[0.08] bg-[#111114] p-4 transition-colors hover:border-white/20"
                >
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {t(cap.area)}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {cap.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-200 transition-colors hover:border-[#c8ff00]/40 hover:text-[#c8ff00]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Structured Biodata Table */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
                <span className="font-mono text-xs text-zinc-400">
                  {locale === "id" ? "DATA PRIBADI" : "SPECIFICATION"}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#c8ff00]" />
              </div>
              <dl className="divide-y divide-white/[0.06]">
                {biodata.specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-3 gap-3 px-5 py-3.5 text-sm transition-colors hover:bg-white/[0.02]"
                  >
                    <dt className="col-span-1 font-mono text-xs text-zinc-500">
                      {t(spec.label)}
                    </dt>
                    <dd className="col-span-2 text-right font-medium text-zinc-200">
                      {t(spec.value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
