import { Code2, ExternalLink, FileSpreadsheet, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function GithubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function Footer({ event }) {
  return (
    <footer className="bg-[#242424] text-white">
      {/* Decorative Waves */}
      <div className="h-12 w-full overflow-hidden bg-amber-100/80">
        <svg viewBox="0 0 1440 65" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M0 28 C180 -5 250 48 430 28 S700 35 850 23 S1120 -5 1280 15 S1390 20 1440 25 L1440 65 L0 65 Z"
            fill="#F4B82A"
          />
          <path
            d="M0 40 C170 10 260 53 430 40 S700 45 850 35 S1120 10 1280 28 S1390 32 1440 35 L1440 65 L0 65 Z"
            fill="#D83B2D"
          />
          <path
            d="M0 53 C190 32 300 57 480 48 S760 55 920 45 S1170 32 1300 40 S1400 43 1440 42 L1440 65 L0 65 Z"
            fill="#242424"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src="/images/paelito-logo-horizontal.png"
              alt="Paelito"
              className="h-11 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-zinc-300">
              Paelito é a plataforma oficial da Paella Beneficente ABADEUS — toda a renda é revertida para os projetos
              sociais da instituição em Criciúma/SC
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial da ABADEUS"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition hover:bg-[#F4B82A] hover:text-[#242424]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-extrabold text-[#F4B82A]">Navegue</h3>
            <nav className="mt-3 flex flex-col gap-2 text-xs text-zinc-300">
              <a href="#how-it-works" className="hover:text-[#F4B82A]">
                Como funciona
              </a>
              <a href="#campaign" className="hover:text-[#F4B82A]">
                Campanha
              </a>
              <a href="#abadeus" className="hover:text-[#F4B82A]">
                ABADEUS
              </a>
              <a href="#menu" className="hover:text-[#F4B82A]">
                Cardápio
              </a>
              <a href="#faq" className="hover:text-[#F4B82A]">
                FAQ
              </a>
            </nav>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-extrabold text-[#F4B82A]">Contato</h3>
            <div className="mt-3 space-y-2.5 text-xs text-zinc-300">
              <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-2.5 hover:text-[#F4B82A]">
                <Mail className="h-4 w-4 shrink-0 text-[#F4B82A]" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a href="tel:+554834622080" className="flex items-center gap-2.5 hover:text-[#F4B82A]">
                <Phone className="h-4 w-4 shrink-0 text-[#F4B82A]" />
                <span>{event.supportWhatsapp || '(48) 3462-2080'}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F4B82A]" />
                <span>{event.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Ecosystem Bar */}
        <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <span className="block text-[11px] font-bold text-[#F4B82A]">
              Projeto Acadêmico · Ciência da Computação (UNESC) + ABADEUS
            </span>
            <span className="block text-[11px] text-zinc-400">
              Ecossistema full-stack: Spring Boot 25 + PostgreSQL (Neon) + React Native + React
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={SITE_CONFIG.swaggerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#F4B82A] hover:text-[#242424]"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>API Docs (Swagger)</span>
              <ExternalLink className="h-3 w-3" />
            </a>

            <a
              href={SITE_CONFIG.csvReportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#F4B82A] hover:text-[#242424]"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>Relatório CSV</span>
            </a>

            <a
              href={SITE_CONFIG.githubApiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#F4B82A] hover:text-[#242424]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub API</span>
            </a>

            <a
              href={SITE_CONFIG.githubAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#F4B82A] hover:text-[#242424]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub App</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-zinc-400 sm:flex-row sm:items-center">
          <span>© 2026 ABADEUS — Associação Beneficente · Criciúma/SC</span>
          <span className="inline-flex items-center gap-1.5">
            Desenvolvido por
            <a
              href="https://github.com/franboisefran"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#F4B82A] transition hover:underline"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>@franboisefran</span>
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
