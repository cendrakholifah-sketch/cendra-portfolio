"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

export function ContactSection() {
  const { locale, t } = useLanguage();
  const { contact, identity } = portfolioData;

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    const subject = encodeURIComponent(
      `[Portfolio Collaboration] from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email || "-"}\n\nMessage:\n${message}`
    );
    setSent(true);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-white/[0.08] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Collaboration CTA & Direct Contacts */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8 lg:col-span-6"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#c8ff00]">
                04 // {locale === "id" ? "KOLABORASI & KONTAK" : "COLLABORATION"}
              </p>
              <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl">
                {t(contact.ctaTitle)}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                {t(contact.ctaSubtitle)}
              </p>
            </div>

            {/* Direct Contact Person Cards */}
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#c8ff00]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Email
                    </p>
                    <p className="text-sm font-medium text-white">{contact.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-[#c8ff00]/50 hover:text-[#c8ff00]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#c8ff00]" />
                      <span>{locale === "id" ? "Tersalin" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{locale === "id" ? "Salin" : "Copy"}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-4 transition-colors hover:border-white/25"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#c8ff00]">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Contact Person / WhatsApp
                    </p>
                    <p className="text-sm font-medium text-white">
                      {contact.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c8ff00]" />
              </a>
            </div>

            {/* Social Media */}
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                {locale === "id" ? "Media Sosial" : "Social Channels"}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {contact.socials.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3 transition-colors hover:border-[#c8ff00]/40"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{soc.name}</p>
                      <p className="font-mono text-[11px] text-zinc-500">
                        {soc.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c8ff00]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Quick Collaboration Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.06] pb-4">
                <h3 className="text-lg font-medium text-white">
                  {locale === "id" ? "Kirim Pesan Cepat" : "Send a Quick Brief"}
                </h3>
                <span className="font-mono text-[11px] text-zinc-500">
                  {locale === "id" ? "Respon < 24 jam" : "< 24h response"}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {locale === "id" ? "Nama Kamu" : "Your Name"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={locale === "id" ? "Contoh: Budi Santoso" : "e.g. Alex Rivera"}
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#c8ff00]/60"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    className="w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#c8ff00]/60"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {locale === "id" ? "Topik / Ide Kolaborasi" : "Project / Collaboration Brief"}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      locale === "id"
                        ? "Ceritakan singkat kebutuhan project atau kolaborasi kamu..."
                        : "Tell me briefly about your project or collaboration idea..."
                    }
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#c8ff00]/60"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c8ff00] px-6 py-3.5 text-sm font-semibold text-[#09090b] transition-transform hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {sent
                      ? locale === "id"
                        ? "Membuka Aplikasi Email..."
                        : "Opening Email Client..."
                      : locale === "id"
                      ? "Kirim Pesan Kolaborasi"
                      : "Send Collaboration Message"}
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-zinc-500 sm:flex-row">
          <p className="font-mono">
            © 2026 {identity.name}.{" "}
            {locale === "id" ? "Dirancang dengan presisi." : "Engineered with precision."}
          </p>
          <p className="font-mono text-[11px] text-zinc-600">
            {identity.location} · {identity.coordinates}
          </p>
        </footer>
      </div>
    </section>
  );
}
