<p align="center">
  <a href="https://github.com/franboisefran/sgpb-api">API</a> · <strong>Web</strong> · <a href="https://github.com/franboisefran/sgpb-app">App Mobile</a>
</p>

# Paelito Web — Landing Page da Paella Beneficente (ABADEUS)

Frontend web da campanha **Paelito — Paella Beneficente ABADEUS** (Criciúma/SC), desenvolvido em **React + Vite** como parte do projeto acadêmico de Ciência da Computação/UNESC para as matérias de Desenvolvimento para Dispositivos Móveis e Engenharia de Software I (a partir da especificação do professor Matheus Leandro Ferreira)

A aplicação apresenta a campanha beneficente, o cardápio em destaque (incluindo o **Combo Paelito**), o progresso da meta solidária, o atalho para envio de dúvidas via WhatsApp, o modal de acesso ao aplicativo mobile **Paelito** e o link para o backend hospedado no Render

---

## Principais Funcionalidades e Seções

* **Header e Hero:** apresentação visual da marca **Paelito**, navegação entre as seções da campanha e acesso rápido ao aplicativo;
* **Sobre a Campanha e Propósito:** contextualização da **Paella Beneficente ABADEUS** em Criciúma/SC, linha do tempo e integração da marca **Paelito** com a identidade da **ABADEUS**;
* **Cardápio e Combos:** exibição dos destaques da edição (incluindo o **Combo Paelito** com minichurros e bebida), formatação de preços e integração com a API REST para dados ao vivo, com fallback de imagem priorizando a URL da API (e foto de churros para os combos quando a API está dormindo ou indisponível);
* **Doação Solidária e Meta da Edição:** bloco de apoio/doação adicional e banner da meta solidária com barra de progresso responsiva e acompanhamento via app;
* **Como Funciona / Retirada:** orientações da campanha e fluxo com QR Code;
* **FAQ e Contato via WhatsApp:** perguntas frequentes, envio direto de dúvida formatada para o WhatsApp e chamada para baixar o app;
* **Modal do Aplicativo (`AppModal`):** acesso ao link/QR Code do aplicativo **Paelito** para pedidos com Pix e retirada

---

## Identidade Visual e Assets (`web/public/images/`)

Os ativos visuais da marca e da campanha ficam padronizados em `web/public/images/` com nomenclatura em inglês:

* `paelito-icon.png` — ícone da marca Paelito
* `paelito-logo.png` — logo principal da marca Paelito
* `paelito-logo-horizontal.png` — versão horizontal da logo Paelito
* `paelito-mascot.png` — mascote Paelito utilizado em destaques, modais e banners
* `abadeus-logo.png` e `abadeus-mark.png` — identidade visual da ABADEUS
* `favicon.svg` — ícone da aba do navegador e metadados Open Graph / Twitter Card

---

## Stack e Integração

* **Frontend:** React + Vite + Tailwind CSS
* **Backend / Dados:** consome endpoints REST da API em Spring Boot (`sgpb-api`, populada via `DataSeeder.java` e hospedada no **Render**)
* **App Mobile:** integra-se ao fluxo do aplicativo **Paelito** (`sgpb-app`)

---

## Como Rodar Localmente

```bash
cd web
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```

---

## Deploy na Vercel

O frontend é publicado na **Vercel** a partir do repositório `sgpb-api` com a seguinte configuração:

* **Root Directory:** `web`
* **Framework Preset:** Vite
* **Build Command:** `npm run build`
* **Output Directory:** `dist`
* **Variável de ambiente (opcional):** `VITE_API_URL` apontando para a URL base da API no Render