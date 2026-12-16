<p align="center">
  <strong>API</strong> · <a href="./web/README.md">Web</a> · <a href="https://github.com/franboisefran/sgpb-app">App Mobile</a>
</p>

# SGPB API — Sistema de Gestão e Venda da Paella Beneficente (ABADEUS)

Backend REST da plataforma **SGPB (Sistema de Gestão e Venda da Paella Beneficente da ABADEUS)**, desenvolvido como projeto acadêmico no curso de Ciência da Computação da UNESC (a partir da especificação do Prof. Matheus) para apoiar a organização, comercialização, acompanhamento de vendas e validação de retiradas da campanha beneficente em **Criciúma/SC**

O repositório também abriga a landing page institucional e de cardápio em `web/` (publicada na Vercel), integrando-se ao ecossistema do aplicativo mobile **Paelito** (`sgpb-app`) e ao backend hospedado no Render

---

## Sobre o Projeto e o Contexto Acadêmico

A **Paella Beneficente da ABADEUS** reúne voluntários, apoiadores e a comunidade local em torno de uma ação social em Criciúma/SC, destinando a arrecadação aos projetos da instituição

Com base no *Projeto de Especificação Técnica* do curso, a plataforma foi concebida para:
* **Centralizar a operação:** reunir edição do evento, catálogo de porções e combos, pedidos, pagamentos, progresso da campanha e validação de retiradas em um único fluxo;
* **Simplificar a jornada de compra e apoio:** permitir que apoiadores consultem informações da campanha, escolham porções/combos ou realizem doação adicional e acompanhem seus pedidos e comprovantes com QR Code;
* **Garantir consistência e transparência:** evitar divergências de estoque ou cobrança, impedir dupla retirada e fornecer indicadores de arrecadação e execução do evento

---

## Ecossistema: API, Landing Page (`web/`) e App Mobile (`sgpb-app`)

O sistema funciona em conjunto com os demais componentes do projeto:

* **Backend API (`sgpb-api` — Java / Spring Boot):** expõe os endpoints REST, regras de negócio, dados iniciais via `DataSeeder.java` (eventos, produtos como Paellas, Combos Paelito e Bebidas, além de métricas de progresso) e persistência de dados. Hospedada no **Render**;
* **Frontend Web (`web/` — React / Vite):** landing page responsiva com identidade visual da campanha **Paelito** e **ABADEUS**, cardápio em destaque (incluindo o **Combo Paelito**), barra de progresso da meta solidária, fluxo de dúvida via WhatsApp, modal de acesso ao app e deploy configurado com `web/` como *Root Directory* na **Vercel**;
* **Aplicativo Mobile (`sgpb-app` — React Native / Expo):** app do comprador e da operação para navegar pelo catálogo completo e combos, fazer pedidos, realizar pagamento (incluindo Pix e doação adicional), acompanhar pedidos, exibir comprovante com QR Code e operar a validação de retiradas

---

## Perfis de Usuário e Regras de Negócio

De acordo com a especificação funcional do projeto, os fluxos contemplam diferentes papéis e garantias operacionais:

* **Administrador / Organizador:** gerencia evento, produtos, lotes/estoques, preços, metas, pedidos, relatórios e regras de retirada;
* **Comprador / Apoiador:** consulta informações da campanha, monta pedidos ou doações extras, acompanha status de pagamento e acessa o comprovante digital com QR Code;
* **Voluntário / Equipe de Entrega:** confere pedidos e realiza a validação única de retirada por QR Code ou código do pedido (com contingência manual);
* **Vendedor / Parceiro:** apoio em vendas/divulgação sem acesso irrestrito a dados financeiros gerais

**Regras essenciais do domínio:**
* Confirmação confiável de pagamento antes de considerar o pedido pago;
* Controle de disponibilidade/estoque e prevenção de dupla retirada;
* Rastreabilidade de pedidos, pagamentos e histórico de alterações de status, com atenção à proteção de dados pessoais (LGPD)

---

## Arquitetura e Stack

* **Backend:** Java (Spring Boot) — API REST
* **Seed / Dados iniciais:** `DataSeeder.java` (edição do evento, itens de cardápio, combos, bebidas e dados iniciais)
* **Frontend Web (`web/`):** React + Vite + Tailwind CSS, deploy na Vercel
* **Mobile (`sgpb-app`):** React Native / Expo consumindo a API REST
* **Infraestrutura / Deploy:** Render (API) e Vercel (Frontend `web/`)

---

## Como Executar Localmente

### 1. Backend (Spring Boot)

```bash
git clone <url-do-repositorio>
cd sgpb-api

# Executar a aplicação (Linux / WSL)
./mvnw spring-boot:run
```

> Nota: no plano gratuito do Render, a instância da API pode hibernar após período de inatividade e levar alguns segundos na primeira requisição para responder

### 2. Frontend Web (`web/`)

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

## Deploy

* **API (Render):** conectada ao repositório principal para build e execução do serviço backend;
* **Landing Page (Vercel):** configurada com **Root Directory** em `web/`, preset **Vite**, comando de build `npm run build` e diretório de saída `dist`

---

## Referência do Projeto

* **Especificação:** *Projeto de Especificação Técnica — Sistema de Gestão e Venda da Paella Beneficente da ABADEUS | Site e Aplicativo Mobile* (Outubro de 2026 — Prof. Matheus Leandro Ferreira / Curso de Ciência da Computação — UNESC)
* **Instituição beneficiada:** ABADEUS — Centro de Inovação Social (Criciúma/SC)