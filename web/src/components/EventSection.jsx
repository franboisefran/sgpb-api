import { useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Cpu,
  ExternalLink,
  GraduationCap,
  Heart,
  MapPin,
  Music,
  Sparkles,
  Users,
} from 'lucide-react';
import { Reveal } from './Reveal';

const CAMPAIGN_MILESTONES = [
  { year: '2022', text: 'Primeira edição solidária preparada na sede junto à comunidade' },
  { year: '2023', text: 'A campanha cresce e conquista o apoio de voluntários e parceiros locais' },
  { year: '2024', text: 'A ação se consolida no calendário beneficente de Criciúma' },
  { year: '2025', text: 'Edição marcante com toda a renda revertida integralmente aos projetos sociais' },
  { year: '2026', text: 'Nasce o Paelito, digitalizando vendas, estoque, Pix e check-in por QR Code' },
];

const PICKUP_GUIDELINES = [
  'Leve o QR Code no celular ou impresso — ele é o seu comprovante único de retirada',
  'Chegue dentro da janela de horário para retirar sua paella quentinha, pronta para servir',
  'Pedidos retirados por terceiros: basta apresentar o QR Code e o código do pedido',
  'Traga uma sacola reutilizável para facilitar o transporte das embalagens',
  'As porções para 4 pessoas vão em embalagem térmica e pesam cerca de 1,8 kg',
];

const TESTIMONIALS = [
  {
    initial: 'M',
    name: 'Mateus Henrique',
    role: 'Ex-aluno do Centro de Inovação Social ABADEUS',
    quote:
      'Entrei na ABADEUS aos 14 anos sem perspectiva. Aprendi programação, robótica e participei da orquestra. Hoje sou desenvolvedor júnior. O Paelito não é só comida gostosa, é o futuro de gente como eu',
  },
  {
    initial: 'A',
    name: 'Amanda Silva',
    role: 'Colaboradora de projetos — ABADEUS',
    quote:
      'Quando cheguei à ABADEUS tinha curiosidade e vontade de aprender, mas poucas oportunidades. Foi aqui que descobri a tecnologia e a música e acreditei que poderia construir um futuro diferente',
  },
  {
    initial: 'F',
    name: 'Fernanda Costa',
    role: 'Família acompanhada — ABADEUS',
    quote:
      'Conhecer o trabalho da ABADEUS foi encontrar acolhimento, apoio e pessoas dispostas a fazer a diferença. Quando uma comunidade cuida das suas famílias, ela transforma vidas',
  },
];

const IMPACT_CARDS = [
  {
    badge: 'Formação',
    title: 'Jovens Capacitados',
    description: 'Cursos técnicos profissionalizantes e encaminhamento ao primeiro emprego',
    icon: GraduationCap,
    iconStyle: 'bg-[#D83B2D] text-white',
    badgeStyle: 'text-[#D83B2D]',
  },
  {
    badge: 'Robótica & IA',
    title: 'Inovação Social',
    description: 'Laboratórios maker e inclusão digital para crianças e adolescentes',
    icon: Cpu,
    iconStyle: 'bg-[#F4B82A] text-[#242424]',
    badgeStyle: 'text-amber-800',
  },
  {
    badge: 'Orquestra',
    title: 'Música Juvenil',
    description: 'Formação gratuita de violino, violoncelo e instrumentos de sopro',
    icon: Music,
    iconStyle: 'bg-sky-200 text-[#236A91]',
    badgeStyle: 'text-[#236A91]',
  },
  {
    badge: 'Acolhimento',
    title: 'Apoio às Famílias',
    description: 'Acompanhamento psicossocial, fortalecimento comunitário e segurança alimentar',
    icon: Users,
    iconStyle: 'bg-emerald-100 text-emerald-800',
    badgeStyle: 'text-emerald-800',
  },
];

export function EventSection({ event }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Rua+Maria+Salete+de+Oliveira+422+Cristo+Redentor+Criciuma+SC';

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="bg-[#FFF9F0]">
      {/* Campaign Banner */}
      <section
        id="campaign"
        className="relative overflow-hidden border-y border-amber-200/70 bg-linear-to-br from-amber-100/90 via-[#FFF5E1] to-[#FFF9F0] py-14 sm:py-20"
      >
        <div className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full bg-[#F4B82A]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#D83B2D]/10 blur-3xl" />

        <Reveal className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-200/80 px-3.5 py-1.5 text-[11px] font-extrabold text-[#D83B2D] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#D83B2D]" />
              Sobre a campanha
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#242424] sm:text-5xl">
              Paella Beneficente <span className="text-[#D83B2D]">ABADEUS</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#624C40] sm:text-base">
              Uma tradição de solidariedade que reúne voluntários, vizinhos e amigos em torno da mesa, e transforma cada
              porção em apoio direto a quem mais precisa
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#242424] shadow-xs">
                <Heart className="h-3.5 w-3.5 text-[#D83B2D]" />
                <span>100% beneficente</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#242424] shadow-xs">
                <Users className="h-3.5 w-3.5 text-[#236A91]" />
                <span>Feita por voluntários</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#242424] shadow-xs">
                <MapPin className="h-3.5 w-3.5 text-amber-700" />
                <span>Criciúma/SC</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-3xl border border-amber-200/90 bg-white/90 p-6 shadow-md backdrop-blur-xs">
              <div className="flex flex-col items-center gap-5 sm:flex-row">
                <div className="animate-float flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl bg-[#FFF5E1] p-3">
                  <img
                    src="/images/paelito-logo.png"
                    alt="Logo Paelito — Paella feita para compartilhar"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="text-center sm:text-left">
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-extrabold text-[#D83B2D] uppercase">
                    <Sparkles className="h-3 w-3" />
                    Campanha oficial
                  </span>
                  <h3 className="mt-2 text-lg leading-snug font-extrabold text-[#242424]">
                    Paella feita para compartilhar
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#624C40]">
                    Toda a renda é destinada aos projetos de educação, tecnologia e acolhimento da ABADEUS
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2 border-t border-amber-100 pt-3 sm:justify-start">
                    <img
                      src="/images/abadeus-mark.png"
                      alt="ABADEUS"
                      className="h-6 w-6 object-contain"
                    />
                    <span className="text-[11px] font-bold text-[#236A91]">
                      ABADEUS · Centro de Inovação Social
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Purpose & Milestones */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1.5 text-[11px] font-extrabold text-[#D83B2D] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#D83B2D]" />
              O propósito
            </span>
            <h2 className="mt-3 text-3xl leading-tight font-extrabold text-[#242424] sm:text-4xl">
              Uma panela grande, <span className="text-[#D83B2D]">um coração maior</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#624C40] sm:text-base">
              Tudo começou com uma panela e muita vontade de ajudar — a paella é um prato feito para dividir, cozinhar
              juntos e sustentar os projetos sociais da ABADEUS
            </p>

            <div className="mt-8 space-y-4 border-l-2 border-dashed border-[#F4B82A] pl-6">
              {CAMPAIGN_MILESTONES.map((item) => (
                <div key={item.year} className="relative">
                  <span className="absolute top-1.5 -left-7.75 h-3 w-3 rounded-full border-2 border-[#FFF9F0] bg-[#D83B2D]" />
                  <div className="flex items-center gap-2">
                    <strong className="text-lg font-extrabold text-[#D83B2D]">{item.year}</strong>
                    {item.year === '2026' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-[#D83B2D]">
                        <img
                          src="/images/paelito-icon.png"
                          alt="Ícone Paelito"
                          className="h-4 w-4 object-contain"
                        />
                        <span>Paelito</span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-[#624C40] sm:text-sm">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-5">
            <div className="group overflow-hidden rounded-3xl bg-linear-to-br from-[#D83B2D] via-[#EA580C] to-[#F59E0B] text-white shadow-xl transition duration-300 hover:-translate-y-1">
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src="/images/purpose-paella.jpg"
                  alt="Preparo da paella beneficente em tacho gigante"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-[#D83B2D] shadow-xs">
                  <Heart className="h-3.5 w-3.5" />
                  <span>100% solidário</span>
                </span>
              </div>

              <div className="p-7">
                <h3 className="text-2xl leading-tight font-extrabold sm:text-3xl">
                  Cada porção financiada mantém oficinas gratuitas o ano inteiro
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  Do primeiro lote ao check-in por QR Code, toda a operação é auditada e revertida para educação,
                  tecnologia e acolhimento no bairro Cristo Redentor
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/20 pt-5">
                  <div>
                    <strong className="block text-2xl font-extrabold sm:text-3xl">100%</strong>
                    <span className="text-xs text-white/85">revertido aos projetos sociais</span>
                  </div>
                  <div>
                    <strong className="block text-2xl font-extrabold sm:text-3xl">Pix + QRCode</strong>
                    <span className="text-xs text-white/85">retirada rápida e sem filas</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pickup Info & Guidelines */}
      <section id="event" className="bg-[#FFF4DF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-200/80 px-3.5 py-1.5 text-[11px] font-extrabold text-[#D83B2D] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#D83B2D]" />
              O evento
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#242424] sm:text-4xl">Informações da retirada</h2>
            <p className="mt-2 max-w-2xl text-sm text-[#624C40]">
              As paellas são preparadas no dia e entregues quentes, prontas para servir — basta apresentar seu QR Code
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Reveal delay={60}>
              <article className="flex h-full items-center gap-4 rounded-2xl border border-amber-200/80 bg-white p-5 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D83B2D] text-white">
                  <Calendar className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold tracking-wider text-[#624C40] uppercase">
                    Data da retirada
                  </span>
                  <strong className="mt-0.5 block text-sm font-extrabold text-[#242424]">
                    Definida a cada edição
                  </strong>
                  <small className="block text-xs text-[#624C40]">Consulte a próxima data no aplicativo</small>
                </div>
              </article>
            </Reveal>

            <Reveal delay={120}>
              <article className="flex h-full items-center gap-4 rounded-2xl border border-amber-200/80 bg-white p-5 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F4B82A] text-[#242424]">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold tracking-wider text-[#624C40] uppercase">
                    Horário
                  </span>
                  <strong className="mt-0.5 block text-sm font-extrabold text-[#242424]">
                    Período de almoço
                  </strong>
                  <small className="block text-xs text-[#624C40]">Janela exibida no seu comprovante</small>
                </div>
              </article>
            </Reveal>

            <Reveal delay={180}>
              <article className="flex h-full items-center gap-4 rounded-2xl border border-amber-200/80 bg-white p-5 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#236A91] text-white">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold tracking-wider text-[#624C40] uppercase">
                    Local
                  </span>
                  <strong className="mt-0.5 block text-sm font-extrabold text-[#242424]">Sede ABADEUS</strong>
                  <small className="block text-xs text-[#624C40]">{event.location}</small>
                </div>
              </article>
            </Reveal>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Reveal delay={80}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-amber-200/80 bg-amber-100/70 p-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#D83B2D]">
                    <MapPin className="h-3.5 w-3.5" />
                    Bairro Cristo Redentor · Criciúma/SC
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold text-[#242424]">
                    Retirada Drive-Thru ou Salão Solidário
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#242424]">{event.location}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#624C40]">
                    Equipe de voluntários sinalizada na entrada para agilizar a entrega sem você precisar sair do carro,
                    se preferir
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#236A91] px-5 py-3 text-xs font-bold text-white shadow-xs transition duration-300 hover:-translate-y-0.5 hover:bg-[#075C85]"
                  >
                    <span>Abrir rota no Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="h-full rounded-3xl border border-amber-200/80 bg-white p-7 shadow-xs">
                <h3 className="flex items-center gap-2 text-xl font-extrabold text-[#242424]">
                  <Sparkles className="h-5 w-5 text-[#F4B82A]" />
                  <span>Orientações aos compradores</span>
                </h3>
                <ul className="mt-5 space-y-3">
                  {PICKUP_GUIDELINES.map((tip) => (
                    <li key={tip} className="flex items-start gap-3 text-sm text-[#624C40]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Social Impact & Testimonials */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full bg-sky-100 px-4 py-1.5 text-xs font-bold text-[#236A91]">
              Décadas de história & transformação social
            </span>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold text-[#242424] sm:text-4xl">
              Mais que uma refeição, um propósito que transforma vidas em Criciúma
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#624C40] sm:text-base">
              A Associação Beneficente ABADEUS atua no coração do bairro Cristo Redentor. Cada ticket de paella
              comprado financia aulas de tecnologia, robótica, música e acolhimento comunitário
            </p>

            <article
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="mt-7 rounded-3xl border border-amber-200/80 bg-white p-6 shadow-sm transition duration-300 hover:shadow-md"
            >
              <div className="text-lg tracking-wider text-[#F4B82A]">★★★★★</div>
              <blockquote className="mt-3 min-h-21 text-sm leading-relaxed text-[#624C40] italic transition-opacity duration-300">
                “{TESTIMONIALS[activeSlide].quote}”
              </blockquote>

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-amber-100 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sm font-extrabold text-[#236A91]">
                    {TESTIMONIALS[activeSlide].initial}
                  </div>
                  <div>
                    <strong className="block text-xs font-extrabold text-[#242424]">
                      {TESTIMONIALS[activeSlide].name}
                    </strong>
                    <span className="block text-[11px] text-[#624C40]">{TESTIMONIALS[activeSlide].role}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {TESTIMONIALS.map((t, index) => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Ver depoimento de ${t.name}`}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        activeSlide === index ? 'w-6 bg-[#D83B2D]' : 'w-2.5 bg-amber-200 hover:bg-amber-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {IMPACT_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={index * 90}>
                  <article className="group h-full rounded-3xl border border-amber-200/80 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110 ${card.iconStyle}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <strong className={`mt-4 block text-2xl font-extrabold ${card.badgeStyle}`}>
                      {card.badge}
                    </strong>
                    <h3 className="mt-1 text-base font-extrabold text-[#242424]">{card.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#624C40]">{card.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
