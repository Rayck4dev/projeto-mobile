## 📱 ShopSmart

O **ShopSmart** é um aplicativo mobile desenvolvido em **React Native + Expo**, com autenticação via **Supabase** e estilização utilizando **NativeWind/TailwindCSS**.

---

> [!NOTE]
> **✅ Projeto Atualizado (Fase 2/2)**
> 
> As atualizações do 2º bimestre foram implementadas com sucesso! A arquitetura foi modularizada, a sincronia com o banco de dados foi blindada através de Services isolados e o controle de checklist dinâmico foi movido de forma nativa para o Supabase. 🚀

---

## 👥 Equipe responsável

- Ana Luiza [GitHub](https://github.com/AnaLuiza2431)
- Emily Pereira [GitHub](https://github.com/Emily2311)
- Kerollayne Akemy [GitHub](https://github.com/KerollayneAkemy)
- Raycka Castro

---

## 🚀 Funcionalidades:

- 🔑 **Autenticação e Escopo Seguros**: Sistema de login e cadastro integrado ao **Supabase Auth** com políticas de RLS (*Row Level Security*) robustas, garantindo o isolamento completo dos dados por usuário.
- 👤 **Gestão de Perfil**: Edição de dados cadastrais do usuário (username e nome) e encerramento de sessão de forma segura.
- 🏛️ **Arquitetura Modular (Pattern Service)**: Separação clara de responsabilidades. Toda a persistência de dados e regras de negócio com o Supabase foram isoladas em uma camada de `Service` (`listService.ts`), reduzindo drasticamente a complexidade dos Hooks e Views.
- 📋 **Fluxo de Criação de Listas Sequencial**: Algoritmo assíncrono blindado para gravação de listas em lote, resolvendo problemas de dessincronização e ordenação de índices retornados do banco de dados.
- 📦 **Controle Dinâmico de Itens e Unidades**: Cadastro de produtos inteligente baseado na categoria escolhida, alternando automaticamente entre venda por **peso** (com máscara de milhar em tempo real) ou por **unidade**.
- 📊 **Checklist Descentralizado (Tabela Pivô)**: O status de conclusão (`done`) agora roda na tabela intermediária (`list_products`), permitindo uma gestão de carrinho muito mais fluida e independente.
- 🔄 **Sincronização Automática por Foco**: Uso do hook `useFocusEffect` na listagem principal para recarregar os contadores de progresso automaticamente sempre que o usuário volta para a tela, corrigindo travamentos no gesto de arrastar para atualizar (*RefreshControl*).
- 💰 **Cálculo Automatizado de Totais**: Tratamento e conversão de strings monetárias para o formato nativo brasileiro (`pt-BR`), com validações de *fallback* para impedir que valores nulos corrompam as restrições de tabelas do banco.

---

O projeto contempla as seguintes telas:

- **Pages Introdutórias**;
- **Login**;
- **Cadastro**;
- **Home**;
- **Perfil**;
- **Edição de Perfil**;
- **Nova Lista**;
- **Minhas Listas**;

---

## ⚙️ Tecnologias utilizadas

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)  
[![React Native](https://img.shields.io/badge/React%20Native-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactnative.dev/)  
[![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)  
[![NativeWind](https://img.shields.io/badge/NativeWind-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://www.nativewind.dev/)  
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)  
[![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)  
[![Lucide Icons](https://img.shields.io/badge/Lucide-000000?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)  
[![APIs](https://img.shields.io/badge/APIs-FF6F00?style=for-the-badge&logo=api&logoColor=white)](#)

---

## 📂 Estrutura de Pastas

```text
├── 📁 app/              # Rotas e navegação principal (Expo Router)
├── 📁 assets/           # Imagens, fontes e arquivos estáticos
├── 📁 src/              # Núcleo do desenvolvimento (Source)
│   ├── 📁 components/   # Componentes reutilizáveis do app
│   ├── 📁 context/      # Contexto global do app
│   ├── 📁 hooks/        # Lógica de estados e efeitos customizados
│   ├── 📁 lib/          # Configurações de bibliotecas
│   ├── 📁 services/     # Camada de persistência de dados
│   ├── 📁 styles/       # Arquivos de estilização (Global/Tailwind)
│   ├── 📁 types/        # Tipagens globais do projeto
│   └── 📁 utils/        # Funções auxiliares e utilitárias
├── .gitignore           # Lista de arquivos ignorados pelo controle de versão
├── .npmrc               # Arquivo de configuração do npm
├── app.json             # Manifesto de configuração do Expo
├── babel.config.js      # Configuração do compilador Babel
├── eslint.config.js     # Configuração do ESLint
├── index.ts             # Ponto de entrada do aplicativo
├── metro.config.js      # Configuração do Metro Bundler
├── nativewind-env.d.ts  # Configuração do NativeWind
├── package.json         # Gerenciamento de dependências e scripts
├── tailwind.config.ts   # Configuração do Tailwind CSS/NativeWind
└── tsconfig.json        # Configurações do compilador TypeScript
```

---

## 🚀 Instalação e execução

### Requisitos

- Node.js (versão LTS recomendada)
- Yarn ou npm
- Expo Go instalado no dispositivo móvel ou emulador configurado
- Expo CLI (opcional, pode usar `npx expo`)
- Conta no [Supabase](https://supabase.com/)

---

### 1. Clonar o repositório

```bash
git clone https://github.com/Rayck4dev/ShopSmart-App.git
cd ShopSmart-App
```

---

### 2. Variáveis de Ambiente

Crie um arquivo .env na raiz do projeto:

```bash
EXPO_PUBLIC_SUPABASE_URL=seu_url_do_supabase
EXPO_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon_do_supabase
```

### 3. Instalar dependências

Após clonar o repositório, instale as dependências do projeto:

```bash
npm install
# ou
yarn install
```

---

### 4. Rodar o projeto

```bash
npx expo start
# ou se rodar pelo app Expo Go
npx expo start --tunnel
```

## 🗄️ Estrutura do Banco (SQLs)

### Profiles

```sql
create table profiles (
  id uuid not null,
  username character varying(50) not null,
  name character varying(100) not null,
  email character varying(150) not null,
  created_at timestamp without time zone null default now(),
  updated_at timestamp without time zone null default now(),
  avatar_url text null,
  xp integer null default 0,
  level integer null default 1,
  constraint profiles_pkey primary key (id),
  constraint profiles_email_key unique (email),
  constraint profiles_username_key unique (username),
  constraint profiles_id_fkey foreign KEY (id) references auth.users (id)
);
```

### Products

```sql
create table products (
  id uuid not null default gen_random_uuid (),
  title text not null,
  price numeric(10, 2) null,
  quantity numeric(10, 2) null,
  category_id uuid null,
  owner_id uuid null,
  created_at timestamp without time zone null default now(),
  done boolean null default false,
  constraint products_pkey primary key (id),
  constraint products_category_id_fkey foreign KEY (category_id) references categories (id) on delete set null,
  constraint products_owner_id_fkey foreign KEY (owner_id) references profiles (id) on delete CASCADE
);
```

### Lists

```sql
create table lists (
  id uuid not null default gen_random_uuid (),
  user_id uuid null,
  name text not null,
  created_at timestamp without time zone null default now(),
  constraint lists_pkey primary key (id),
  constraint lists_user_id_fkey foreign KEY (user_id) references profiles (id) on delete CASCADE
);
```

### List Products

```sql
create table list_products (
  list_id uuid not null,
  product_id uuid not null,
  quantity double precision null default 1,
  constraint list_products_pkey primary key (list_id, product_id),
  constraint list_products_list_id_fkey foreign KEY (list_id) references lists (id) on delete CASCADE,
  constraint list_products_product_id_fkey foreign KEY (product_id) references products (id) on delete CASCADE
);
```

### Categories

```sql
create table categories (
  id uuid not null default gen_random_uuid (),
  nome text not null,
  usa_valor_por_peso boolean null default false,
  emoji text null,
  constraint categories_pkey primary key (id)
);
```

## 🔒 Row Level Security (RLS)

Este projeto usa **Supabase RLS** para garantir que cada usuário só consiga acessar seus próprios dados.

### Profiles

```sql
create policy "Usuário só vê seu perfil"
on profiles for select
using (id = auth.uid());

create policy "Usuário só insere seu perfil"
on profiles for insert
with check (id = auth.uid());

create policy "Usuário só atualiza seu perfil"
on profiles for update
using (id = auth.uid());

create policy "Usuário só deleta seu perfil"
on profiles for delete
using (id = auth.uid());
```

### Products

```sql
CREATE POLICY "owners can view products"
ON products FOR SELECT
USING (owner_id = auth.uid());

CREATE POLICY "owners can insert products"
ON products FOR INSERT
WITH CHECK (owner_id = auth.uid());

CREATE POLICY "owners can update products"
ON products FOR UPDATE
USING (owner_id = auth.uid());

CREATE POLICY "owners can delete products"
ON products FOR DELETE
USING (owner_id = auth.uid());
```

### Lists

```sql
CREATE POLICY "owners can view lists"
ON lists FOR SELECT
USING (user_id = auth.uid());

CREATE POLICY "owners can insert lists"
ON lists FOR INSERT
WITH CHECK (user_id = auth.uid());

CREATE POLICY "owners can update lists"
ON lists FOR UPDATE
USING (user_id = auth.uid());

CREATE POLICY "owners can delete lists"
ON lists FOR DELETE
USING (user_id = auth.uid());
```

### List Products

```sql
CREATE POLICY "owners can view list_products"
ON list_products FOR SELECT
USING (
  list_id IN (SELECT id FROM lists WHERE user_id = auth.uid())
);

CREATE POLICY "owners can insert list_products"
ON list_products FOR INSERT
WITH CHECK (
  list_id IN (SELECT id FROM lists WHERE user_id = auth.uid())
);

CREATE POLICY "owners can update list_products"
ON list_products FOR UPDATE
USING (
  list_id IN (SELECT id FROM lists WHERE user_id = auth.uid())
);

CREATE POLICY "owners can delete list_products"
ON list_products FOR DELETE
USING (
  list_id IN (SELECT id FROM lists WHERE user_id = auth.uid())
);
```


### Categories

```sql
CREATE POLICY "all users can view categories"
ON categories FOR SELECT
USING (true);
```

## 📝 Dados de Inicialização (Seeds)

### Categories

```sql
insert into categories (nome, usa_valor_por_peso, emoji) values
('legumes', true, '🍅'),
('frutas', true, '🥭'),
('verduras', true, '🥬'),
('bebidas', false, '🥤'),
('higiene', false, '🧴'),
('padaria', true, '🥖'),
('outros', false, '📦');
```

> Developed with ☕ by ShopSmart Team.