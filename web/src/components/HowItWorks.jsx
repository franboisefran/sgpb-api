import {
  CheckCircle2,
  CreditCard,
  MapPin,
  QrCode,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { Reveal } from './Reveal';

const ORDER_STEPS = [
  {
    number: '01',
    title: 'Baixe o aplicativo',
    description: 'Instale o app Paelito no seu celular Android pelo link ou QR Code oficial',
    icon: Smartphone,
    accent: 'bg-amber-200 text-[#242424]',
    badge: 'bg-amber-100 text-amber-800',
  },
  {
    number: '02',
    title: 'Explore o cardápio',
    description: 'Escolha entre Paella de Frutos do Mar, Carnes, Veggie, combos e bebidas',
    icon: Utensils,
    accent: 'bg-rose-200 text-[#D83B2D]',
    badge: 'bg-rose-100 text-[#D83B2D]',
  },
  {
    number: '03',
    title: 'Monte seu pedido',
    description: 'Defina as porções e, se quiser, adicione uma doação pedagógica extra',
    icon: ShoppingCart,
    accent: 'bg-sky-200 text-[#236A91]',
    badge: 'bg-sky-100 text-[#236A91]',
  },
  {
    number: '04',
    title: 'Finalize via Pix',
    description: 'Pague com Pix Copia e Cola e libere seu QR Code de retirada na hora',
    icon: CreditCard,
    accent: 'bg-amber-200 text-[#242424]',
    badge: 'bg-amber-100 text-amber-800',
  },
];

const PICKUP_STEPS = [
  {
    title: 'Pagamento confirmado',
    description: 'Assim que o Pix é compensado, o pedido muda para pago no app',
    icon: CheckCircle2,
    style: 'bg-rose-100 text-[#D83B2D]',
  },
  {
    title: 'QR Code disponível',
    description: 'Acesse o comprovante digital a qualquer momento na aba Meus Pedidos',
    icon: QrCode,
    style: 'bg-sky-100 text-[#236A91]',
  },
  {
    title: 'No dia do evento',
    description: 'Apresente seu QR Code na Sede ABADEUS (Drive-Thru ou Salão Solidário)',
    icon: MapPin,
    style: 'bg-amber-100 text-amber-800',
  },
  {
    title: 'Aproveite sua paella!',
    description: 'Nossa equipe valida o código em segundos e entrega sua porção quentinha',
    icon: Utensils,
    style: 'bg-rose-100 text-[#D83B2D]',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#FFF4DF] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4B82A] px-3.5 py-1.5 text-[11px] font-extrabold tracking-wide text-[#242424] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Fácil de usar
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#242424] sm:text-4xl">
                Como garantir sua paella?
              </h2>
            </div>

            <p className="border-l-2 border-[#F4B82A] pl-4 text-sm leading-relaxed text-[#624C40] lg:col-span-5">
              Faça seu pedido pelo aplicativo de forma rápida, transparente e sem filas no dia da retirada
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ORDER_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={index * 90}>
                <article className="group flex h-full flex-col rounded-3xl border border-amber-200/60 bg-white/90 p-6 shadow-xs transition duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110 ${step.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className={`rounded-xl px-2.5 py-1 text-base font-extrabold ${step.badge}`}>
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#242424]">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#624C40]">{step.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="my-14 h-px bg-linear-to-r from-transparent via-amber-300 to-transparent" />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4B82A] px-3.5 py-1.5 text-[11px] font-extrabold tracking-wide text-[#242424] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Retirada do pedido
            </span>
            <h2 className="mt-3 text-3xl leading-tight font-extrabold text-[#242424] sm:text-4xl">
              Seu QR Code para retirar sem filas!
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#624C40]">
              Cada ticket aprovado gera um código único antifraude — os voluntários escaneiam na hora e liberam sua
              encomenda sem papelada
            </p>
          </Reveal>

          <Reveal delay={120} className="flex justify-center lg:col-span-3">
            <div className="relative flex h-60 w-60 items-center justify-center rounded-full bg-amber-200/75">
              <div className="animate-float-tilt w-40 rounded-3xl border-4 border-[#242424] bg-white p-4 text-center shadow-xl">
                <span className="block text-[10px] font-extrabold text-[#D83B2D] uppercase">Meu Pedido</span>
                <div className="my-2.5 flex justify-center rounded-xl bg-[#FFF5E1] p-2.5">
                  <QrCode className="h-16 w-16 text-[#242424]" />
                </div>
                <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                  ✓ Pago via Pix
                </span>
              </div>
            </div>
          </Reveal>

          <div className="space-y-4 lg:col-span-4">
            {PICKUP_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 80}>
                  <article className="flex items-start gap-3.5 rounded-2xl p-2 transition hover:bg-white/60">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${item.style}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-[#242424]">{item.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#624C40]">{item.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
