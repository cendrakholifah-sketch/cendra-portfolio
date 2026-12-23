"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin, User } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const { locale, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const { identity } = portfolioData;

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20 md:pb-28 md:pt-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Typography & Core Value */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            {identity.availability.available && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c8ff00]/30 bg-[#c8ff00]/10 px-3 py-1 font-mono text-[11px] tracking-wider text-[#c8ff00]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c8ff00] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c8ff00]" />
                </span>
                {t(identity.availability.label)}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-zinc-500">
              <MapPin className="h-3 w-3" />
              {identity.location}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400"
          >
            {identity.name} — {t(identity.role)}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="text-4xl font-medium leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            {t(identity.headline)}{" "}
            <span className="font-serif italic text-[#c8ff00]">
              {t(identity.headlineItalic)}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {t(identity.tagline)}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[#c8ff00] px-6 py-3 text-sm font-semibold text-[#09090b] transition-transform hover:scale-[1.02] active:scale-[0.99]"
            >
              <span>
                {locale === "id" ? "Lihat Karya & Project" : "Explore Selected Works"}
              </span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111114] px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
            >
              <span>
                {locale === "id" ? "Ajakan Kolaborasi" : "Let's Collaborate"}
              </span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c8ff00]" />
            </a>
          </motion.div>
        </div>

        {/* Right: Architectural Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="lg:col-span-5"
        >
          <div className="group relative mx-auto max-w-sm lg:ml-auto lg:mr-0">
            {/* Corner Reticle Brackets */}
            <div className="pointer-events-none absolute -left-2 -top-2 h-5 w-5 border-l-2 border-t-2 border-[#c8ff00]/70 transition-all duration-300 group-hover:-left-3 group-hover:-top-3" />
            <div className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 border-r-2 border-t-2 border-[#c8ff00]/70 transition-all duration-300 group-hover:-right-3 group-hover:-top-3" />
            <div className="pointer-events-none absolute -bottom-2 -left-2 h-5 w-5 border-b-2 border-l-2 border-[#c8ff00]/70 transition-all duration-300 group-hover:-bottom-3 group-hover:-left-3" />
            <div className="pointer-events-none absolute -bottom-2 -right-2 h-5 w-5 border-b-2 border-r-2 border-[#c8ff00]/70 transition-all duration-300 group-hover:-bottom-3 group-hover:-right-3" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-[#111114]">
              {!imgError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={identity.avatarPath}
                  alt={identity.name}
                  onError={() => setImgError(true)}
                  className="h-full w-full origin-[50%_15%] object-cover object-[50%_4%] grayscale transition-all duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-b from-[#151519] to-[#0c0c0f] p-6 text-center">
                  <div className="flex w-full items-center justify-between font-mono text-[10px] text-zinc-500">
                    <span>IMG // PORTRAIT</span>
                    <span>{identity.coordinates}</span>
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                      <User className="h-10 w-10 text-zinc-500" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-zinc-300">
                        {locale === "id" ? "Slot Foto Profil" : "Portrait Photo Slot"}
                      </p>
                      <p className="mt-1 max-w-[210px] text-xs text-zinc-500">
                        {locale === "id"
                          ? "Simpan foto kamu sebagai public/avatar.jpg untuk menampilkannya di sini."
                          : "Place your photo at public/avatar.jpg to display it here."}
                      </p>
                    </div>
                  </div>

                  <div className="w-full border-t border-white/[0.06] pt-3 font-mono text-[10px] tracking-widest text-zinc-600">
                    {identity.handle}
                  </div>
                </div>
              )}

              {/* Subtle bottom telemetry bar */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-[#09090b]/80 px-4 py-2.5 backdrop-blur-md">
                <span className="font-mono text-[11px] text-zinc-300">
                  {identity.name}
                </span>
                <span className="font-mono text-[10px] text-[#c8ff00]">
                  {identity.coordinates}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
