import { useState } from 'react';
import { Menu, ShoppingBag, Smartphone, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#how-it-works', label: 'Como funciona' },
  { href: '#campaign', label: 'Campanha' },
  { href: '#abadeus', label: 'ABADEUS' },
  { href: '#menu', label: 'Cardápio' },
  { href: '#faq', label: 'FAQ' },
];

export function Header({ onOpenAppModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-amber-200/80 bg-[#FFF9F0]/95 backdrop-blur-md">
      <div className="flex items-center justify-center bg-[#D83B2D] px-4 py-1.5 text-center text-[11px] font-semibold text-white sm:text-xs">
        <span>Paella Beneficente ABADEUS · Criciúma/SC · 100% revertida aos projetos sociais</span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <a href="#top" className="flex shrink-0 items-center transition hover:scale-[1.02]">
            <img
              src="/images/paelito-logo-horizontal.png"
              alt="Paelito — Paella Beneficente ABADEUS"
              className="h-11 w-auto object-contain sm:h-12"
            />
          </a>

          <button
            type="button"
            onClick={onOpenAppModal}
            className="hidden items-center gap-2 rounded-full border border-[#236A91]/25 bg-sky-100/80 px-4 py-2 text-xs font-bold text-[#236A91] transition duration-300 hover:-translate-y-0.5 hover:bg-sky-100 hover:shadow-sm md:inline-flex"
          >
            <Smartphone className="h-4 w-4" />
            <span>BAIXE O APP</span>
          </button>
        </div>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold tracking-wide text-[#242424] uppercase transition hover:text-[#D83B2D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#menu"
            className="hidden items-center gap-2 rounded-full bg-[#D83B2D] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#BD3025] hover:shadow-md sm:inline-flex"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>PEÇA SUA PAELLA</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Abrir menu"
            className="rounded-xl p-2 text-[#242424] hover:bg-amber-100 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-amber-200/80 bg-[#FFF9F0] px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-sm font-semibold text-[#242424] hover:text-[#D83B2D]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAppModal();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#D83B2D] px-5 py-2.5 text-sm font-bold text-white"
            >
              <Smartphone className="h-4 w-4" />
              <span>Baixar App Paelito</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
