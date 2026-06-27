# 📦 Reserve API

API RESTful para gerenciamento de reservas de recursos (salas e equipamentos), construída com **NestJS**, **Prisma ORM** e **PostgreSQL**.

O sistema permite que usuários comuns reservem recursos disponíveis, enquanto administradores possuem controle total sobre recursos e reservas. A aplicação conta com autenticação JWT, controle de acesso por roles, documentação Swagger interativa e atualização automática de status via cron job.

---

## 🧰 Tecnologias

| Camada          | Tecnologia                                                   |
| --------------- | ------------------------------------------------------------ |
| Runtime         | [Node.js 22](https://nodejs.org/)                            |
| Framework       | [NestJS 11](https://nestjs.com/)                             |
| Banco de Dados  | [PostgreSQL 16](https://www.postgresql.org/)                 |
| ORM             | [Prisma 7](https://www.prisma.io/)                           |
| Autenticação    | JWT ([passport-jwt](https://github.com/mikenicholson/passport-jwt)) |
| Validação       | [Zod 4](https://zod.dev/)                                   |
| Documentação    | [Swagger (OpenAPI)](https://swagger.io/)                     |
| Testes          | [Vitest](https://vitest.dev/) + [Supertest](https://github.com/ladjs/supertest) |
| Containerização | [Docker](https://www.docker.com/) + Docker Compose           |

---

## 📐 Arquitetura

O projeto segue uma **arquitetura modular** inspirada em Clean Architecture, com separação clara de responsabilidades:

```
src/
├── common/              # Constantes e documentação compartilhada
├── generated/           # Client Prisma gerado automaticamente
├── infra/               # Camada de infraestrutura
│   ├── auth/            # Guards, estratégias JWT e decorators de roles
│   ├── cryptography/    # Abstração de hash (bcrypt)
│   ├── database/        # Conexão Prisma
│   ├── env/             # Validação de variáveis de ambiente (Zod)
│   ├── https/           # Filtros globais, DTOs compartilhados
│   └── pipes/           # Pipe de validação Zod customizado
├── modules/
│   ├── users/           # Módulo de usuários
│   ├── resources/       # Módulo de recursos (salas/equipamentos)
│   └── reservations/    # Módulo de reservas
│       ├── controllers/ # Controllers + testes E2E
│       ├── cron/        # Cron job de atualização de status
│       ├── database/    # Implementação Prisma do repositório
│       ├── docs/        # Decorators de documentação Swagger
│       ├── dtos/        # Schemas de validação Zod
│       ├── entities/    # Entidade de domínio
│       ├── presenters/  # Transformação de dados para resposta HTTP
│       ├── repositories/# Interface abstrata do repositório
│       └── use-cases/   # Casos de uso + testes unitários
├── test/
│   ├── cryptography/    # Fake hasher para testes
│   ├── factories/       # Factories (unit + Prisma) para geração de dados
│   ├── repositories/    # Repositórios in-memory
│   └── setup-e2e.ts     # Setup dos testes E2E (schema isolado)
```

Cada módulo segue o padrão:
**Controller → Use Case → Repository (interface) → Prisma Repository (implementação)**

---

## 🗄️ Modelo de Dados

```
┌──────────────┐       ┌──────────────────┐       ┌────────────────┐
│    users     │       │   reservations   │       │   resources    │
├──────────────┤       ├──────────────────┤       ├────────────────┤
│ id      (PK) │──┐    │ id          (PK) │    ┌──│ id        (PK) │
│ name         │  └───>│ user_id     (FK) │    │  │ name           │
│ email (uniq) │       │ resource_id (FK) │<───┘  │ type (enum)    │
│ password     │       │ start_date       │       │ is_active      │
│ role (enum)  │       │ end_date         │       │ created_at     │
│ created_at   │       │ status (enum)    │       └────────────────┘
└──────────────┘       │ created_at       │
                       └──────────────────┘

Roles: ADMIN | COMMON
Resource Types: ROOM | EQUIPMENT
Reservation Status: PENDING | ACTIVE | CANCELED | COMPLETED
```

---

## 🚀 Como Iniciar

### Pré-requisitos

- [Node.js 22+](https://nodejs.org/)
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/)

### 1. Clone o repositório

```bash
git clone https://github.com/enzomakenzy/reserve-api.git
cd reserve-api
```

### 2. Configure as variáveis de ambiente

```bash
cp .env.example .env
```

Preencha o arquivo `.env`:

```env
NODE_ENV=dev
PORT=3333
JWT_SECRET=sua-chave-secreta-aqui
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=reserve_db
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/reserve_db
```

> **Nota:** A porta do PostgreSQL no Docker Compose é mapeada como `5432:5432`. Portanto, se a sua porta 5432 estiver ocupada, altere para uma outra porta no env e na entrada no `docker-compose.yml`.

### 3. Suba o banco de dados

```bash
docker compose up db -d
```

### 4. Instale as dependências

```bash
npm install
```

### 5. Gere o client Prisma e rode as migrations

```bash
npx prisma generate
npx prisma migrate deploy
```

### 6. (Opcional) Rode o seed para criar o admin padrão

```bash
npx prisma migrate --seed
```

Isso cria o usuário administrador:
| Campo    | Valor                |
| -------- | -------------------- |
| Nome     | John Doe             |
| Email    | johndoe@email.com    |
| Senha    | ReserveAPI123!       |
| Role     | ADMIN                |

### 7. Inicie o servidor

```bash
npm run start:dev
```

A API estará disponível em `http://localhost:3333`.

---

## 🐳 Docker (Produção)

Para subir a aplicação completa (API + Banco) em containers:

```bash
docker compose up --build -d
```

O Docker irá:
1. Subir o PostgreSQL e aguardar o healthcheck.
2. Buildar a imagem da API (multi-stage build).
3. Rodar `prisma migrate deploy` automaticamente.
4. Iniciar o servidor na porta `3333`.

---

## 📖 Documentação (Swagger)

Com o servidor rodando, acesse:

```
http://localhost:3333/api
```

A documentação interativa do Swagger permite testar todos os endpoints diretamente no navegador.

---

## 🔗 Endpoints

### Auth

| Método | Rota                    | Descrição                  | Acesso  |
| ------ | ----------------------- | -------------------------- | ------- |
| POST   | `/auth/login`           | Autenticação (retorna JWT) | Público |

### Users

| Método | Rota                    | Descrição                        | Acesso  |
| ------ | ----------------------- | -------------------------------- | ------- |
| POST   | `/users/common`         | Registrar usuário comum          | Público |
| POST   | `/users/admin`          | Registrar administrador          | ADMIN   |
| GET    | `/users/me`             | Obter perfil do usuário logado   | Autenticado |

### Resources

| Método | Rota                    | Descrição                        | Acesso  |
| ------ | ----------------------- | -------------------------------- | ------- |
| POST   | `/resources`            | Criar novo recurso               | ADMIN   |
| GET    | `/resources`            | Listar recursos (paginado)       | Autenticado |
| PATCH  | `/resources/toggle/:id` | Ativar/desativar recurso         | ADMIN   |

### Reservations

| Método | Rota                          | Descrição                              | Acesso  |
| ------ | ----------------------------- | -------------------------------------- | ------- |
| POST   | `/reservations`               | Criar nova reserva                     | Autenticado |
| GET    | `/reservations/user`          | Listar reservas do próprio usuário     | Autenticado |
| GET    | `/reservations`               | Listar todas as reservas (admin)       | ADMIN   |
| PATCH  | `/reservations/cancel`        | Cancelar uma reserva                   | Autenticado |
| GET    | `/resources/:id/schedule`     | Consultar agenda/disponibilidade       | Autenticado |

---

## ⏰ Cron Job

A aplicação possui um cron job que roda **a cada minuto** e atualiza automaticamente o status das reservas:

- **PENDING → ACTIVE**: Quando a `startDate` já passou.
- **ACTIVE → COMPLETED**: Quando a `endDate` já passou.

Isso garante que o ciclo de vida das reservas funcione sem intervenção manual.

---

## 🧪 Testes

### Testes Unitários

Testam os **use cases** de forma isolada, utilizando repositórios in-memory e fake timers do Vitest.

```bash
npm run test
```

### Testes E2E

Testam os **controllers** com requisições HTTP reais contra um banco PostgreSQL dedicado. Cada arquivo de teste cria um schema isolado que é destruído após a execução.

> **Pré-requisito:** O banco de dados precisa estar rodando (`docker compose up db -d`).

```bash
npm run test:e2e
```

### Cobertura

```bash
npm run test:cov
```

---

## 📁 Scripts Disponíveis

| Script              | Descrição                                |
| ------------------- | ---------------------------------------- |
| `npm run start:dev` | Inicia em modo desenvolvimento (watch)   |
| `npm run build`     | Compila o projeto para produção          |
| `npm run start:prod`| Inicia o build de produção               |
| `npm run test`      | Executa testes unitários                 |
| `npm run test:e2e`  | Executa testes end-to-end                |
| `npm run test:cov`  | Executa testes com relatório de cobertura|
| `npm run lint`      | Verifica e corrige problemas de lint     |

---

## 🔒 Regras de Negócio

- **Reservas não podem ser criadas no passado.**
- **A data de início deve ser anterior à data de fim.**
- **Não é possível reservar um recurso inativo.**
- **Conflitos de horário são detectados** — dois usuários não podem reservar o mesmo recurso no mesmo período.
- **Somente o dono da reserva pode cancelá-la** (ou um admin).
- **O endpoint de agenda** (`/resources/:id/schedule`) retorna apenas os blocos de horário ocupados, **sem expor quem realizou a reserva** — protegendo a privacidade dos usuários.

---

## 📄 Licença

Este projeto está sob licença privada (UNLICENSED).
