# SGPB API — Sistema de Gestão da Paella Beneficente (ABADEUS)

API RESTful desenvolvida em **Java 25** e **Spring Boot 4** para o gerenciamento de vendas, controle de estoque em tempo real, pagamentos via Pix e validação de retiradas da **Paella Beneficente ABADEUS** (Criciúma/SC).

> Cliente mobile oficial: **[sgpb-app](../sgpb-app)** (React Native + Expo com modo contingência offline via SQLite).

---

## Stack & Ferramentas

- **Java 25** & **Spring Boot 4** (WebMVC, Data JPA, Scheduling, Security Crypto)
- **PostgreSQL 16** (containerizado com Docker Compose)
- **Hibernate** (12 entidades de domínio e auditoria)
- **OpenAPI / Swagger UI** (`springdoc-openapi`)
- **JUnit 5 + Mockito** (testes unitários das regras de negócio)
- **Maven** (com Maven Wrapper `./mvnw`)

---

## Regras de Negócio & Arquitetura

- **Reserva temporária de estoque (TTL de 15 min):** ao criar um pedido (`PENDING`), o estoque é reservado imediatamente e um código Pix Copia e Cola é gerado com validade de 15 minutos (`expiresAt`).
- **Expiração automática (`@Scheduled`):** job em segundo plano verifica a cada 60 segundos pedidos pendentes vencidos, altera o status para `EXPIRED` e devolve automaticamente as unidades ao estoque.
- **Confirmação de pagamento idempotente:** valida `externalId` e status do pedido para impedir cobranças duplicadas, registra o pagamento e libera o QR Code único de retirada.
- **Trava anti-fraude na retirada:** bloqueia qualquer tentativa de segunda retirada (`PICKED_UP`), exige perfil `VOLUNTEER` ou `ADMIN` e emite recibo (`REC-...`) com log de auditoria.
- **Contingência offline:** expõe endpoints dedicados (`/api/pickups/sync-data` e `/api/pickups/sync-offline`) para o app mobile operar via SQLite local caso a internet falhe no evento e sincronizar depois.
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

## Como Executar Localmente

### Pré-requisitos
- **Docker** e **Docker Compose**
- **JDK 25** (ou Maven Wrapper `./mvnw` incluso)

### 1. Subir o PostgreSQL
```bash
docker compose up -d
