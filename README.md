<p align="center">
  <strong>API</strong> · <a href="#paelito-web">Web</a> · <a href="https://github.com/franboisefran/sgpb-app">App Mobile</a>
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
* **Frontend Web ([`web/`](./web) — React / Vite / Tailwind CSS):** landing page responsiva com identidade visual da campanha **Paelito** e **ABADEUS**, cardápio em destaque (incluindo o **Combo Paelito**), barra de progresso da meta solidária, fluxo de dúvida via WhatsApp, modal de acesso ao app e deploy configurado com `web/` como *Root Directory* na **Vercel**;
* **Aplicativo Mobile ([`sgpb-app`](https://github.com/franboisefran/sgpb-app) — React Native / Expo):** app oficial do comprador e da operação para navegar pelo catálogo completo e combos, fazer pedidos, realizar pagamento (incluindo Pix e doação adicional), acompanhar pedidos, exibir comprovante com QR Code, operar a validação de retiradas e modo contingência offline via **SQLite**

---

## Stack & Ferramentas

- **Java 25** & **Spring Boot 4** (WebMVC, Data JPA, Scheduling, Security Crypto)
- **PostgreSQL 16** (containerizado com Docker Compose)
- **Hibernate** (12 entidades de domínio e auditoria)
- **OpenAPI / Swagger UI** (`springdoc-openapi`)
- **JUnit 5 + Mockito** (testes unitários das regras de negócio)
- **Maven** (com Maven Wrapper `./mvnw`)
- **Docker** (`Dockerfile` multi-stage e `docker-compose.yml`)

---

## Perfis de usuário e regras de negócio

De acordo com a especificação funcional do projeto, os fluxos contemplam diferentes papéis e garantias operacionais:

* **Administrador / Organizador:** gerencia evento, produtos, lotes/estoques, preços, metas, pedidos, relatórios e regras de retirada;
* **Comprador / Apoiador:** consulta informações da campanha, monta pedidos ou doações extras, acompanha status de pagamento e acessa o comprovante digital com QR Code;
* **Voluntário / Equipe de Entrega:** confere pedidos e realiza a validação única de retirada por QR Code ou código do pedido (com contingência manual);
* **Vendedor / Parceiro:** apoio em vendas/divulgação sem acesso irrestrito a dados financeiros gerais

**Regras de Negócio & Arquitetura Implementadas:**
- **Reserva temporária de estoque (TTL de 15 min):** ao criar um pedido (`PENDING`), o estoque é reservado imediatamente e um código Pix Copia e Cola é gerado com validade de 15 minutos (`expiresAt`);
- **Expiração automática (`@Scheduled`):** job em segundo plano verifica a cada 60 segundos pedidos pendentes vencidos, altera o status para `EXPIRED` e devolve automaticamente as unidades ao estoque;
- **Confirmação de pagamento idempotente:** valida `externalId` e status do pedido para impedir cobranças duplicadas, registra o pagamento e libera o QR Code único de retirada;
- **Trava anti-fraude na retirada:** bloqueia qualquer tentativa de segunda retirada (`PICKED_UP`), exige perfil `VOLUNTEER` ou `ADMIN` e emite recibo (`REC-...`) com log de auditoria;
- **Contingência offline:** expõe endpoints dedicados (`/api/pickups/sync-data` e `/api/pickups/sync-offline`) para o app mobile operar via SQLite local caso a internet falhe no evento e sincronizar depois;
- **Segurança & Auditoria:** senhas armazenadas com hash **BCrypt**, bloqueio temporário após 5 tentativas inválidas de login (HTTP `429`), tratamento global de exceções (`@RestControllerAdvice`) e histórico completo de transições de status (`order_status_history`).

---

## Principais Endpoints

| Módulo | Método | Rota | Descrição |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/login` | Autenticação com trava de 5 tentativas |
| **Auth** | `POST` | `/api/auth/register` | Autocadastro de compradores (`BUYER`) |
| **Auth** | `POST` | `/api/auth/staff` | Cadastro de equipe (`ADMIN`, `VOLUNTEER`, `PARTNER`) |
| **Eventos** | `GET` | `/api/events/{eventId}/products` | Catálogo de produtos e estoque disponível |
| **Eventos** | `PATCH` | `/api/events/products/{productId}/toggle` | Pausa ou reativa um item no cardápio |
| **Eventos** | `POST` | `/api/events/{eventId}/batches` | Criação de novos lotes de venda |
| **Pedidos** | `POST` | `/api/orders` | Cria pedido, reserva estoque por 15 min e gera Pix |
| **Pedidos** | `POST` | `/api/orders/{orderId}/pay` | Confirmação idempotente de pagamento |
| **Pedidos** | `POST` | `/api/orders/{orderId}/cancel` | Cancela pedido pendente e devolve estoque (`ADMIN`) |
| **Pedidos** | `POST` | `/api/orders/{orderId}/refund` | Estorna pedido pago com justificativa (`ADMIN`) |
| **Pedidos** | `GET` | `/api/orders/{orderId}/history` | Trilha de auditoria do pedido |
| **Pedidos** | `GET` | `/api/orders/dashboard` | Indicadores financeiros e operacionais |
| **Retiradas** | `POST` | `/api/pickups/validate` | Validação única por QR Code ou código manual |
| **Retiradas** | `GET` | `/api/pickups/sync-data` | Snapshot de pedidos pagos para modo offline |
| **Retiradas** | `POST` | `/api/pickups/sync-offline` | Sincronização em lote de retiradas offline |

---

## Como executar localmente

### 1. Backend (Docker Compose — API + PostgreSQL 16)

```bash
git clone https://github.com/franboisefran/sgpb-api.git
cd sgpb-api

# Subir API e banco de dados
docker compose up -d --build
```

A API fica disponível em `http://localhost:8080` e o Swagger UI em `http://localhost:8080/swagger-ui.html`. Para rodar os testes unitários: `./mvnw test`

> **Alternativa (Maven local):** caso queira rodar a API fora do container, pare apenas o serviço da API (`docker stop sgpb-api`) mantendo o PostgreSQL ativo e execute `./mvnw spring-boot:run`
>
> **Nota (Render):** no plano gratuito do Render, a instância da API pode hibernar após inatividade e levar alguns segundos na primeira requisição

---

<a id="paelito-web"></a>

## Paelito Web — Landing Page da Paella Beneficente (`web/`)

Frontend web da campanha **Paelito — Paella Beneficente ABADEUS** (Criciúma/SC), desenvolvido em **React + Vite + Tailwind CSS** Apresenta a campanha beneficente, o cardápio em destaque (incluindo o **Combo Paelito**), o progresso da meta solidária, o atalho para envio de dúvidas via WhatsApp, o modal de acesso ao aplicativo mobile **Paelito** e a integração com o backend hospedado no Render

![Landing page Paelito Web — Paella Beneficente ABADEUS](./assets/paelito-web.png)

### Principais funcionalidades e seções

- **Header e Hero:** apresentação visual da marca **Paelito**, navegação entre as seções da campanha e acesso rápido ao aplicativo;
- **Sobre a Campanha e Propósito:** contextualização da **Paella Beneficente ABADEUS** em Criciúma/SC, linha do tempo e integração da marca **Paelito** com a identidade da **ABADEUS**;
- **Cardápio e Combos:** exibição dos destaques da edição (incluindo o **Combo Paelito** com minichurros e bebida), formatação de preços e integração com a API REST para dados ao vivo, com fallback de imagem priorizando a URL da API (e foto de churros para os combos quando a API está dormindo ou indisponível);
- **Doação Solidária e Meta da Edição:** bloco de apoio/doação adicional e banner da meta solidária com barra de progresso responsiva e acompanhamento via app;
- **Como Funciona / Retirada:** orientações da campanha e fluxo com QR Code;
- **FAQ e Contato via WhatsApp:** perguntas frequentes, envio direto de dúvida formatada para o WhatsApp e chamada para baixar o app;
- **Modal do Aplicativo (`AppModal`):** acesso ao link/QR Code do aplicativo **Paelito** para pedidos com Pix e retirada

### Identidade visual e assets (`web/public/images/`)

- `paelito-icon.png` — ícone da marca Paelito
- `paelito-logo.png` — logo principal da marca Paelito
- `paelito-logo-horizontal.png` — versão horizontal da logo Paelito
- `paelito-mascot.png` — mascote Paelito utilizado em destaques, modais e banners
- `abadeus-logo.png` e `abadeus-mark.png` — identidade visual da ABADEUS
- `favicon.svg` — ícone da aba do navegador e metadados Open Graph / Twitter Card

### Como rodar o Frontend Web localmente

```bash
cd web
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```

### Deploy na Vercel

O frontend é publicado na **Vercel** a partir deste repositório com a seguinte configuração:
- **Root Directory:** `web`
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Variável de ambiente (opcional):** `VITE_API_URL` apontando para a URL base da API no Render

---

## Referência do projeto

- **Especificação:** *Projeto de Especificação Técnica — Sistema de Gestão e Venda da Paella Beneficente da ABADEUS | Site e Aplicativo Mobile* (Outubro de 2026 — Prof. Matheus Leandro Ferreira · Ciência da Computação — UNESC)
- **Instituição beneficiada:** ABADEUS — Centro de Inovação Social (Criciúma/SC)

