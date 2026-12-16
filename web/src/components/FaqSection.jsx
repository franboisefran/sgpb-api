import { useState } from 'react';
import { ArrowRight, ChevronDown, Mail, MessageCircle, Phone } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../config/site';
import { getWhatsappDigits } from '../hooks/useEventData';
import { Reveal } from './Reveal';

export function FaqSection({ event, onOpenAppModal }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [questionText, setQuestionText] = useState('');

  const whatsappDigits = getWhatsappDigits(event.supportWhatsapp);
  const whatsappDisplay = event.supportWhatsapp || '(48) 3462-2080';

  function handleSendQuestion(e) {
    e.preventDefault();
    const message = questionText.trim();
    if (!message) return;

    const url = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
      `Olá! Tenho uma dúvida sobre a Paella Beneficente ABADEUS: ${message}`
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setQuestionText('');
  }

  return (
    <section id="faq" className="bg-[#FFF9F0] pt-16 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1.5 text-[11px] font-extrabold text-[#D83B2D] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#D83B2D]" />
              FAQ
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#242424] sm:text-4xl">Perguntas frequentes</h2>

            <div className="mt-6 rounded-3xl border border-rose-200/70 bg-amber-50/90 p-6 shadow-xs transition duration-300 hover:shadow-md">
              <img
                src="/images/paelito-mascot.png"
                alt="Mascote Paelito"
                className="animate-float h-16 w-16 object-contain"
              />
              <h3 className="mt-3 text-lg font-extrabold text-[#242424]">Ainda ficou com dúvida?</h3>

              <div className="mt-3 space-y-2 text-xs text-[#624C40]">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 transition hover:text-[#D83B2D]"
                >
                  <Mail className="h-4 w-4 text-[#D83B2D]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition hover:text-[#D83B2D]"
                >
                  <Phone className="h-4 w-4 text-[#D83B2D]" />
                  <span>{whatsappDisplay} (WhatsApp)</span>
                </a>
              </div>

              <form onSubmit={handleSendQuestion} className="mt-5 border-t border-rose-200/60 pt-5">
                <div className="flex items-center gap-2 text-[#242424]">
                  <MessageCircle className="h-4 w-4 text-[#D83B2D]" />
                  <label htmlFor="visitor-question" className="text-xs font-extrabold">
                    Envie sua dúvida direto pelo WhatsApp
                  </label>
                </div>

                <textarea
                  id="visitor-question"
                  rows={3}
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Escreva sua pergunta aqui..."
                  className="mt-2.5 w-full rounded-2xl border border-amber-200 bg-white p-3 text-xs text-[#242424] outline-none transition focus:border-[#D83B2D]"
                />

                <button
                  type="submit"
                  disabled={!questionText.trim()}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1DA851] px-5 py-3 text-xs font-extrabold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#178A44] disabled:cursor-not-allowed disabled:opacity-80"
                >
                  <span>Enviar no WhatsApp</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-3 lg:col-span-7 lg:pt-14">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <article
                  key={item.question}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen ? 'border-[#D83B2D] bg-amber-50/80 shadow-xs' : 'border-amber-200/80 bg-amber-100/50'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#242424] transition hover:text-[#D83B2D]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#D83B2D]' : 'text-[#624C40]'
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 text-xs leading-relaxed text-[#624C40] sm:text-sm">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </Reveal>
        </div>
      </div>

      {/* Bottom CTA */}
      <Reveal>
        <div className="bg-linear-to-b from-[#FFF9F0] to-amber-100/80 px-4 py-14 text-center">
          <h2 className="text-3xl font-extrabold text-[#242424] sm:text-4xl">Bora garantir a sua?</h2>
          <p className="mt-2 text-sm text-[#624C40]">Cada porção ajuda a transformar vidas em Criciúma!</p>

          <button
            type="button"
            onClick={onOpenAppModal}
            className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-amber-200 bg-white px-6 py-3 text-sm font-extrabold text-[#242424] shadow-md transition duration-300 hover:-translate-y-1 hover:text-[#236A91] hover:shadow-lg"
          >
            <img
              src="/images/paelito-mascot.png"
              alt="Paelito"
              className="h-8 w-auto object-contain"
            />
            <span>Baixar App Paelito</span>
          </button>
        </div>
      </Reveal>
    </section>
  );
}
