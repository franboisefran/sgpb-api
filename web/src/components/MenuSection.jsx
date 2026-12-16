import { useState } from 'react';
import { ArrowRight, Heart, ShoppingBag, Utensils } from 'lucide-react';
import { FEATURED_DISHES } from '../config/site';
import { formatCurrency } from '../hooks/useEventData';
import { Reveal } from './Reveal';

function DishCard({ dish, liveProduct, onOpenAppModal }) {
  const [imageError, setImageError] = useState(false);

  const displayName = liveProduct?.name || dish.name;
  const displayPrice = liveProduct?.price ?? dish.fallbackPrice;
  const imageSrc = liveProduct?.imageUrl || dish.image;
  const isSoldOut = liveProduct?.isActive === false || liveProduct?.stockLimit === 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-amber-200/80 bg-white shadow-xs transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative h-48 w-full overflow-hidden bg-linear-to-br from-amber-100 via-orange-100 to-rose-100">
        {!imageError ? (
          <img
            src={imageSrc}
            alt={displayName}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 text-[#D83B2D] shadow-xs transition duration-300 group-hover:scale-110">
              <Utensils className="h-6 w-6" />
            </div>
            <span className="mt-2 text-xs font-bold text-[#242424]">{dish.portion}</span>
          </div>
        )}

        <span className="absolute top-3 left-3 rounded-full bg-[#F4B82A] px-3 py-1 text-[10px] font-extrabold text-[#242424] shadow-xs">
          {dish.badge}
        </span>

        {isSoldOut && (
          <span className="absolute right-3 bottom-3 rounded-full bg-zinc-900 px-2.5 py-0.5 text-[10px] font-bold text-white">
            Esgotado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg leading-snug font-extrabold text-[#242424]">{displayName}</h3>
        <p className="mt-1 text-xs leading-relaxed text-[#624C40]">{dish.description}</p>
        <span className="mt-2 block text-[11px] font-semibold text-amber-800">{dish.portion}</span>

        <div className="mt-3 mb-5 border-t border-amber-100 pt-3">
          <span className="block text-[10px] font-extrabold tracking-wider text-[#D83B2D] uppercase">
            Ingredientes
          </span>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[#624C40]">{dish.ingredients}</p>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-amber-100 pt-4">
          <div>
            <span className="block text-[9px] font-bold tracking-wider text-[#624C40] uppercase">
              Preço solidário
            </span>
            <strong className="text-2xl font-extrabold text-[#D83B2D]">
              {formatCurrency(displayPrice)}
            </strong>
          </div>

          <button
            type="button"
            disabled={isSoldOut}
            onClick={onOpenAppModal}
            aria-label={`Pedir ${displayName} no app`}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4B82A] text-[#242424] transition duration-300 group-hover:bg-[#D83B2D] group-hover:text-white hover:scale-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingBag className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function MenuSection({ products, progress, onOpenAppModal }) {
  const [liked, setLiked] = useState(false);

  const hasLiveSales = progress && Number(progress.soldUnits) > 0;
  const percent = hasLiveSales ? Math.min(100, Math.round(progress.progressPercent)) : null;

  return (
    <section
      id="menu"
      className="bg-linear-to-b from-amber-100/70 via-[#FFF5E1] to-[#FFF9F0] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-200/80 px-4 py-1.5 text-[11px] font-extrabold text-amber-900 uppercase">
            <span className="h-2 w-2 rounded-full bg-[#D83B2D]" />
            Cardápio oficial
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[#242424] sm:text-4xl">Escolha o sabor da sua mesa</h2>
          <p className="mt-2 text-sm text-[#624C40]">
            Porções preparadas no dia pelos nossos voluntários com ingredientes selecionados
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_DISHES.map((dish, idx) => {
            const liveProduct = products.find(
              (p) => p.id === dish.matchId || p.name?.toLowerCase().includes(dish.matchKeyword)
            );
            return (
              <Reveal key={dish.name} delay={idx * 90}>
                <DishCard dish={dish} liveProduct={liveProduct} onOpenAppModal={onOpenAppModal} />
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenAppModal}
            className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-6 py-3 text-xs font-extrabold text-[#D83B2D] transition duration-300 hover:-translate-y-0.5 hover:bg-[#D83B2D] hover:text-white hover:shadow-md"
          >
            <span>Ver cardápio completo e combos no app</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-3 text-xs text-[#624C40]">Cada pedido ajuda a transformar vidas!</p>
        </Reveal>

        {/* Solidarity Meal Banner */}
        <Reveal>
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-amber-200 bg-amber-50 p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-200 bg-white p-2 shadow-xs">
                <img
                  src="/images/paelito-icon.png"
                  alt="Ícone Paelito"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#242424]">
                  Quer doar uma marmita solidária ou contribuir com um valor extra?
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#624C40] sm:text-sm">
                  No checkout do app Paelito você pode adicionar uma doação pedagógica destinada às famílias atendidas
                  pela ABADEUS
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenAppModal}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D83B2D] px-6 py-3.5 text-xs font-extrabold text-white shadow-xs transition duration-300 hover:-translate-y-0.5 hover:bg-[#BD3025]"
            >
              <span>APOIAR NO APP</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        {/* Campaign Goal Banner */}
        <Reveal>
          <div className="relative mt-12 overflow-hidden rounded-3xl bg-linear-to-br from-[#D83B2D] via-[#EA580C] to-[#F59E0B] p-8 text-white shadow-xl sm:p-12">
            {/* Decorative Glows */}
            <div className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[#F4B82A]/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3.5 py-1 text-[10px] font-extrabold uppercase backdrop-blur-xs">
                  <Heart className="h-3.5 w-3.5" />
                  Apoie a causa
                </span>

                <h2 className="mt-4 text-3xl leading-[1.1] font-extrabold sm:text-4xl lg:text-[42px]">
                  Ajude a ABADEUS a bater a
                  <span className="block text-[#F4B82A]">meta desta edição!</span>
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
                  Compartilhe com amigos, faça seu pedido pelo aplicativo e acompanhe a arrecadação em tempo real
                </p>

                {/* Progress Box */}
                <div className="mt-6 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-xs">
                  <div
                    className="h-4 overflow-hidden rounded-full bg-black/20"
                    role="progressbar"
                    aria-valuenow={percent ?? 18}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="animate-pulse-bar h-full rounded-full bg-linear-to-r from-[#F4B82A] to-amber-200 transition-all duration-1000"
                      style={{ width: `${percent ?? 18}%` }}
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 text-xs font-bold text-white/95">
                    <span>
                      {hasLiveSales
                        ? `Meta solidária em andamento (${progress.soldUnits} porções garantidas)`
                        : 'Campanha solidária aberta — acompanhe o progresso no app'}
                    </span>
                    {percent !== null && <span className="shrink-0 text-[#F4B82A]">{percent}%</span>}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLiked((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F4B82A] px-6 py-3 text-xs font-extrabold text-[#242424] shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-amber-300"
                  >
                    <Heart className={`h-4 w-4 transition ${liked ? 'scale-110 fill-[#D83B2D] text-[#D83B2D]' : ''}`} />
                    <span>{liked ? 'Apoio registrado!' : 'Quero apoiar'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenAppModal}
                    className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/10 px-6 py-3 text-xs font-extrabold text-white backdrop-blur-xs transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#D83B2D]"
                  >
                    <span>Pedir no app</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex justify-center lg:col-span-5">
                <div className="animate-float flex h-56 w-56 items-center justify-center rounded-full bg-[#FFF5E1] p-4 shadow-2xl ring-8 ring-white/15 sm:h-64 sm:w-64">
                  <img
                    src="/images/paelito-mascot.png"
                    alt="Mascote Paelito apoiando a campanha"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
