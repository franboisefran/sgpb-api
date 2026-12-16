import { Calendar, CheckCircle2, Heart, MapPin, QrCode, ShoppingBag, Smartphone, Sparkles } from 'lucide-react';

export function Hero({ onOpenAppModal }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-linear-to-b from-[#FFF5E1] via-[#FFF6E5] to-[#FFF4DF] pt-32 pb-20 sm:pt-36 sm:pb-24"
    >
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#F4B82A]/20 blur-2xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="animate-hero-in lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#F4B82A]/25 px-4 py-2 text-xs font-bold text-[#236A91]">
            <span>Paella Beneficente</span>
            <span className="text-[#D83B2D]">•</span>
            <span>Uma iniciativa ABADEUS</span>
          </div>

          <h1 className="text-4xl leading-[1.04] font-extrabold tracking-tight text-[#242424] sm:text-5xl lg:text-6xl">
            Uma causa{' '}
            <span className="block text-[#D83B2D]">que alimenta o futuro</span>
            <span className="mt-1 block text-[#D83B2D]">Sabor que transforma!</span>
          </h1>

          <div className="mt-3 h-2 w-56 rounded-full bg-[#F4B82A]" />

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#624C40] sm:text-base">
            Compre sua Paella Beneficente pelo aplicativo Paelito e ajude a transformar vidas em Criciúma/SC —{' '}
            <strong className="font-bold text-[#242424]">100% da arrecadação</strong> é destinada diretamente aos
            projetos sociais da ABADEUS
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#D83B2D] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#D83B2D]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#BD3025] hover:shadow-lg"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Ver cardápio</span>
            </a>

            <button
              type="button"
              onClick={onOpenAppModal}
              className="inline-flex items-center gap-2.5 rounded-full border border-amber-300/90 bg-white/90 px-6 py-3.5 text-sm font-bold text-[#242424] shadow-xs transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
            >
              <Smartphone className="h-4 w-4 text-[#236A91]" />
              <span>Baixar App Android</span>
            </button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3.5 rounded-2xl border border-amber-200/80 bg-white p-4 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-wider text-[#624C40] uppercase">
                  Retirada no evento
                </span>
                <strong className="block text-sm font-bold text-[#242424]">Confira a próxima data</strong>
                <small className="text-xs text-[#624C40]">Agenda atualizada no app</small>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-amber-200/80 bg-white p-4 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-[#236A91]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-wider text-[#624C40] uppercase">
                  Local do evento
                </span>
                <strong className="block text-sm font-bold text-[#242424]">Sede ABADEUS</strong>
                <small className="text-xs text-[#624C40]">Cristo Redentor · Criciúma/SC</small>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <img
              src="/images/abadeus-mark.png"
              alt="ABADEUS — Centro de Inovação Social"
              className="h-11 w-auto object-contain"
            />
            <p className="text-xs font-medium text-[#624C40]">
              Uma mesa cheia de sabor, solidariedade e transformação social
            </p>
          </div>
        </div>

        {/* Preview estilizado do App Paelito com flutuação suave */}
        <div className="relative flex flex-col items-center justify-center lg:col-span-5">
          <div className="animate-float relative mx-auto w-full max-w-[290px]">
            <div className="rounded-[40px] border-[8px] border-[#242424] bg-[#242424] p-2 shadow-2xl">
              <div className="overflow-hidden rounded-[30px] bg-[#FFF9F0]">
                <div className="flex items-center justify-between bg-[#D83B2D] px-5 pt-4 pb-3 text-white">
                  <div className="flex items-center gap-2">
                    <img
                      src="/images/paelito-icon.png"
                      alt="Ícone Paelito"
                      className="h-7 w-7 rounded-lg bg-white p-0.5 object-contain"
                    />
                    <div className="leading-tight">
                      <span className="block text-xs font-extrabold">Paelito</span>
                      <span className="block text-[10px] text-white/85">ABADEUS · Solidário</span>
                    </div>
                  </div>
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold">Pix ativo</span>
                </div>

                <div className="space-y-3 p-4">
                  <div className="rounded-2xl bg-white p-3.5 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#D83B2D] uppercase">Pedido confirmado</span>
                      <span className="text-[10px] font-bold text-emerald-700">#PAEL-2026</span>
                    </div>
                    <div className="my-3 flex items-center justify-center rounded-xl bg-[#FFF5E1] py-5">
                      <QrCode className="h-20 w-20 text-[#242424]" />
                    </div>
                    <div className="flex items-center justify-center gap-1.5 rounded-full bg-emerald-100 py-1.5 text-[11px] font-bold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Pronto para retirada</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl bg-amber-100/80 p-3">
                    <img
                      src="/images/paelito-mascot.png"
                      alt="Mascote Paelito"
                      className="h-11 w-11 shrink-0 object-contain"
                    />
                    <div className="text-left">
                      <strong className="block text-xs font-extrabold text-[#242424]">Sem filas no dia</strong>
                      <span className="block text-[10px] text-[#624C40]">
                        Apresente o QR Code no Drive-Thru ou Salão Solidário
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2.5 rounded-2xl border border-amber-200/80 bg-white px-3.5 py-2.5 shadow-sm transition duration-300 hover:-translate-y-1">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D83B2D] text-white">
                <Heart className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-[9px] font-bold text-[#624C40] uppercase">Causa ABADEUS</span>
                <strong className="block text-xs font-extrabold text-[#242424]">100% beneficente</strong>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl border border-amber-200/80 bg-white px-3.5 py-2.5 shadow-sm transition duration-300 hover:-translate-y-1">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F4B82A] text-[#242424]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-[9px] font-bold text-[#624C40] uppercase">Paella Solidária</span>
                <strong className="block text-xs font-extrabold text-[#242424]">Sabor que transforma</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
