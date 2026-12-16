const API_BASE = (import.meta.env.VITE_API_URL || 'https://sgpb-api.onrender.com/api').replace(/\/$/, '');
const API_ORIGIN = API_BASE.replace(/\/api$/, '');

export const SITE_CONFIG = {
  apiBaseUrl: API_BASE,
  swaggerUrl: `${API_ORIGIN}/swagger-ui/index.html`,
  csvReportUrl: `${API_BASE}/orders/report.csv`,
  githubApiUrl: 'https://github.com/franboisefran/sgpb-api',
  githubAppUrl: 'https://github.com/franboisefran/sgpb-app',
  abadeusUrl: 'https://www.abadeus.org.br/',
  instagramUrl: 'https://www.instagram.com/abadeusoficial/',
  email: 'contato@abadeus.com.br',
  appDownloadUrl:
    import.meta.env.VITE_APP_DOWNLOAD_URL ||
    'https://expo.dev/accounts/franboises-team/projects/sgpb-app/builds/db99d3e3-a10d-4f46-bac8-b3fe3ed9432e',
};

export const FALLBACK_EVENT = {
  id: 1,
  title: 'Paella Beneficente ABADEUS',
  description:
    'Paella feita para compartilhar — mais que uma refeição, uma causa que transforma vidas em Criciúma/SC',
  location: 'Rua Maria Salete de Oliveira, 422 — Cristo Redentor, Criciúma/SC',
  supportWhatsapp: '(48) 3462-2080',
};

export const FEATURED_DISHES = [
  {
    matchId: 1,
    matchKeyword: 'frutos do mar (individual)',
    name: 'Paella de frutos do mar',
    description: 'Camarão, lula e mexilhão preparados no açafrão',
    portion: 'Individual · 450g',
    fallbackPrice: 50,
    badge: 'Mais pedida',
    image: '/images/seafood-paella.png',
    ingredients:
      'Arroz com açafrão, camarão, lula em anéis, mexilhão, pimentões, ervilhas, tomate, azeite de oliva, caldo de peixe e limão',
  },
  {
    matchId: 4,
    matchKeyword: 'carnes (individual)',
    name: 'Paella de carnes',
    description: 'Frango, lombo suíno e linguiça artesanal',
    portion: 'Individual · 450g',
    fallbackPrice: 45,
    badge: 'Clássica',
    image: '/images/meat-paella.png',
    ingredients:
      'Arroz com açafrão, frango em pedaços, lombo suíno, linguiça, vagem, pimentões, ervilhas, tomate, azeite e temperos selecionados',
  },
  {
    matchId: 7,
    matchKeyword: 'veggie (individual)',
    name: 'Paella veggie',
    description: 'Cogumelos frescos, alcachofras e pimentões',
    portion: 'Individual · 450g',
    fallbackPrice: 40,
    badge: 'Sem carne',
    image: '/images/veggie-paella.png',
    ingredients:
      'Arroz com açafrão, cogumelos frescos, alcachofras, pimentões, ervilhas, tomate, azeitonas, caldo de legumes e salsinha',
  },
  {
    matchId: 10,
    matchKeyword: 'combo paelito frutos do mar',
    name: 'Combo Paelito frutos do mar',
    description: 'Porção individual + 4 minichurros artesanais + refrigerante lata ou água',
    portion: 'Combo completo · 450g + bebida',
    fallbackPrice: 65,
    badge: 'Combo especial',
    image: 'https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=800',
    ingredients:
      'Paella individual de frutos do mar (também disponível nas versões carnes e veggie no app), 4 minichurros artesanais e refrigerante lata ou água mineral',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Até quando posso comprar?',
    answer:
      'As vendas ficam abertas até a véspera da retirada ou enquanto houver porções disponíveis nos lotes ativos no aplicativo',
  },
  {
    question: 'Quais formas de pagamento são aceitas?',
    answer:
      'Pelo aplicativo Paelito o pagamento é feito via Pix (Copia e Cola) com confirmação rápida e liberação imediata do QR Code de retirada',
  },
  {
    question: 'O que acontece se eu não pagar o Pix a tempo?',
    answer:
      'Cada pedido reserva o estoque por 15 minutos. Se o pagamento não for concluído dentro desse prazo, o pedido expira automaticamente e as porções voltam ao estoque',
  },
  {
    question: 'Posso pedir para outra pessoa retirar?',
    answer:
      'Sim! Basta que a pessoa responsável pela retirada apresente o QR Code ou o código do pedido no dia do evento',
  },
  {
    question: 'Há opção sem frutos do mar ou sem carne?',
    answer:
      'Sim! Além da Paella de Frutos do Mar, temos Paella de Carnes e Paella Veggie (100% sem carne), nas versões individual, para 2 ou 4 pessoas',
  },
  {
    question: 'Como funciona o comprovante e a retirada?',
    answer:
      'Assim que o pagamento é confirmado, seu QR Code fica disponível na aba "Meus Pedidos" do app. No dia da retirada, os voluntários validam o código em segundos sem filas',
  },
];
