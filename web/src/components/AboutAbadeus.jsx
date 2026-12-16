import { BookOpen, Code2, ExternalLink, Heart, Sparkles, Users } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

const TIMELINE_EVENTS = [
  {
    year: '1960',
    badge: 'bg-rose-100 text-[#D83B2D]',
    text: 'Fundação da ABADEUS em 1º de abril, em Criciúma, por um grupo de voluntários',
  },
  {
    year: '1989',
    badge: 'bg-amber-100 text-amber-800',
    text: 'Ampliação da atuação, fortalecendo projetos educacionais e de formação',
  },
  {
    year: '2011',
    badge: 'bg-sky-100 text-[#236A91]',
    text: 'Consolidação de programas de qualificação profissional e inclusão produtiva',
  },
  {
    year: '2021',
    badge: 'bg-rose-100 text-[#D83B2D]',
    text: 'Reconhecimento como Centro de Inovação Social, com foco em tecnologia e empreendedorismo',
  },
];

const PILLARS = [
  {
    title: 'Educação e aprendizagem',
    description:
      'Educação infantil e programas de formação que fortalecem o desenvolvimento integral de crianças e jovens',
    icon: BookOpen,
    cardBg: 'bg-rose-50 border-rose-200/70',
    iconColor: 'text-[#D83B2D]',
  },
  {
    title: 'Tecnologia e inovação',
    description:
      'Cursos, oficinas e projetos de inclusão digital, com foco em tecnologia e aprendizagem prática',
    icon: Code2,
    cardBg: 'bg-sky-50 border-sky-200/70',
    iconColor: 'text-[#236A91]',
  },
  {
    title: 'Inclusão produtiva',
    description: 'Jovem Aprendiz, qualificação profissional e incentivo ao empreendedorismo local',
    icon: Users,
    cardBg: 'bg-amber-50 border-amber-200/70',
    iconColor: 'text-amber-700',
  },
];

export function AboutAbadeus() {
  return (
    <section id="abadeus" className="bg-cream-soft">
      <div className="bg-linear-to-br from-ocean-dark via-[#0876A7] to-[#075B83] py-16 text-white sm:py-20">
        <Reveal className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex items-center justify-start border-b border-white/25 pb-6 lg:col-span-3 lg:justify-center lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
            <img
              src="/images/abadeus-logo.png"
              alt="Logo da ABADEUS"
              className="h-28 w-auto object-contain brightness-0 invert sm:h-32"
            />
          </div>

          <div className="lg:col-span-5">
            <span className="text-xs font-extrabold tracking-widest text-saffron uppercase">Quem somos</span>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">A ABADEUS</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/90">
              Associação beneficente sem fins lucrativos que atua em Criciúma, promovendo o desenvolvimento social por
              meio da educação, da inovação, da inclusão e do fortalecimento comunitário
            </p>
            <a
              href={SITE_CONFIG.abadeusUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-ocean-dark transition duration-300 hover:-translate-y-0.5 hover:bg-sky-50"
            >
              <span>Conheça a ABADEUS</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:col-span-4">
            <article className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs transition duration-300 hover:-translate-y-1 hover:bg-white/15">
              <Sparkles className="h-6 w-6 text-saffron" />
              <strong className="mt-3 block text-2xl font-extrabold">1960</strong>
              <p className="mt-1 text-[11px] leading-snug text-white/85">Fundada em Criciúma</p>
            </article>

            <article className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs transition duration-300 hover:-translate-y-1 hover:bg-white/15">
              <Heart className="h-6 w-6 text-saffron" />
              <strong className="mt-3 block text-2xl font-extrabold">100%</strong>
              <p className="mt-1 text-[11px] leading-snug text-white/85">Sem fins lucrativos</p>
            </article>

            <article className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs transition duration-300 hover:-translate-y-1 hover:bg-white/15">
              <Sparkles className="h-6 w-6 text-saffron" />
              <strong className="mt-3 block text-xl font-extrabold">CIS</strong>
              <p className="mt-1 text-[11px] leading-snug text-white/85">Centro de Inovação Social</p>
            </article>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1.5 text-[11px] font-extrabold text-tomato uppercase">
                <span className="h-2 w-2 rounded-full bg-tomato" />
                Nossa história
              </span>
              <h2 className="mt-3 text-3xl leading-tight font-extrabold text-ink sm:text-4xl">
                De um gesto de cuidado a um movimento de <span className="text-tomato">transformação</span>
              </h2>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-muted lg:col-span-6">
              <p>
                A ABADEUS nasceu em Criciúma em 1º de abril de 1960, a partir da iniciativa de um grupo de voluntários
                que se uniu para arrecadar roupas e alimentos e apoiar famílias em situação de vulnerabilidade
              </p>
              <p>
                O que começou como um gesto solidário se tornou uma instituição referência em desenvolvimento humano,
                educação e inovação social, sempre ao lado da comunidade
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE_EVENTS.map((item, idx) => (
            <Reveal key={item.year} delay={idx * 90}>
              <article className="h-full rounded-3xl border border-amber-200/80 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className={`inline-block rounded-full px-4 py-1 text-sm font-extrabold ${item.badge}`}>
                  {item.year}
                </span>
                <p className="mt-4 text-xs leading-relaxed text-muted sm:text-sm">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1.5 text-[11px] font-extrabold text-tomato uppercase">
              <span className="h-2 w-2 rounded-full bg-tomato" />
              O que fazemos
            </span>
            <h3 className="mt-3 text-2xl leading-tight font-extrabold text-ink sm:text-3xl">
              Um Centro de <span className="text-tomato">Inovação Social</span> para a comunidade
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
              Promovemos oportunidades de aprendizagem, inclusão produtiva e empreendedorismo para crianças, jovens e
              adultos
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 100}>
                  <article
                    className={`h-full rounded-3xl border p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-md ${pillar.cardBg}`}
                  >
                    <Icon className={`h-10 w-10 ${pillar.iconColor}`} />
                    <h4 className="mt-4 text-lg font-extrabold text-ink">{pillar.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{pillar.description}</p>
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
