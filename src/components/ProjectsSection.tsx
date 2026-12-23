"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, FolderPlus, X } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

type FilterCategory = "all" | "web" | "systems" | "design";

export function ProjectsSection() {
  const { locale, t } = useLanguage();
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filters: { id: FilterCategory; label: string }[] = [
    { id: "all", label: locale === "id" ? "Semua" : "All" },
    { id: "web", label: "Web & App" },
    { id: "systems", label: "Systems / AI" },
    { id: "design", label: "Design" },
  ];

  const visibleProjects =
    filter === "all"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-white/[0.08] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header + Filter */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#c8ff00]">
              03 // {locale === "id" ? "KARYA & PROJECT" : "SELECTED WORKS"}
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight text-white sm:text-4xl">
              {locale === "id" ? "Project Pilihan" : "Featured Projects"}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-[#111114] p-1">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`relative z-10 rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    active ? "font-semibold text-[#09090b]" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="proj-filter"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#c8ff00]"
                    />
                  )}
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              onClick={() => setSelected(project)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8ff00]/40"
            >
              <div>
                <div className="mb-5 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                  <span>{project.code}</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="text-xl font-medium text-white transition-colors group-hover:text-[#c8ff00]">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-500">
                  {t(project.role)}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {t(project.summary)}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.06] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between font-mono text-xs text-zinc-400 group-hover:text-white">
                  <span>
                    {locale === "id" ? "Buka Studi Kasus" : "Read Case Study"}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c8ff00]" />
                </div>
              </div>
            </motion.article>
          ))}

          {/* Upcoming Project Slot */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.01] p-6 text-center">
            <FolderPlus className="mb-3 h-7 w-7 text-zinc-600" />
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              {locale === "id" ? "Slot Project Berikutnya" : "Upcoming Project Slot"}
            </p>
            <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-zinc-500">
              {locale === "id"
                ? "Tambahkan project terbaru kamu dengan mudah di src/data/portfolio.ts"
                : "Add your upcoming projects easily inside src/data/portfolio.ts"}
            </p>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-8 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111114] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-xs text-[#c8ff00]">
                    {selected.code} · {selected.year}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-medium text-white sm:text-3xl">
                    {selected.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-zinc-400">
                    {t(selected.role)} · <span className="text-[#c8ff00]">{t(selected.status)}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-white/10 p-2 text-zinc-400 hover:border-white/30 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-300">
                {selected.liveUrl && (
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-[#09090b]">
                    <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-3.5 py-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {locale === "id" ? "Pratinjau Langsung (Interaktif)" : "Live Interactive Preview"}
                      </span>
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-[#c8ff00] hover:underline"
                      >
                        <span>{locale === "id" ? "Layar Penuh" : "Full Screen"}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                    <iframe
                      src={selected.liveUrl}
                      title={selected.title}
                      className="h-[340px] w-full bg-white sm:h-[400px]"
                      loading="lazy"
                    />
                  </div>
                )}

                <div>
                  <h4 className="mb-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {locale === "id" ? "Tantangan" : "The Challenge"}
                  </h4>
                  <p>{t(selected.challenge)}</p>
                </div>

                <div>
                  <h4 className="mb-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {locale === "id" ? "Solusi & Arsitektur" : "Solution & Architecture"}
                  </h4>
                  <p>{t(selected.solution)}</p>
                </div>

                <div className="rounded-xl border border-[#c8ff00]/20 bg-[#c8ff00]/5 p-4">
                  <h4 className="mb-1 font-mono text-[11px] uppercase tracking-wider text-[#c8ff00]">
                    {locale === "id" ? "Hasil & Catatan" : "Outcome & Notes"}
                  </h4>
                  <p className="text-zinc-200">{t(selected.impact)}</p>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#c8ff00] px-5 py-2.5 text-xs font-semibold text-[#09090b] transition-transform hover:scale-[1.02]"
                  >
                    <span>{locale === "id" ? "Kunjungi Live" : "Visit Live"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
