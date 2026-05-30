# 🎬 MOVIEFLIX

## Descrição do Projeto

O MOVIEFLIX é uma aplicação web desenvolvida com o objetivo de permitir o gerenciamento de filmes por meio de um sistema completo com autenticação de usuários e operações de CRUD (Create, Read, Update e Delete).

A aplicação conta com uma tela de login para controle de acesso e um dashboard onde os filmes podem ser cadastrados e visualizados. Os dados são armazenados utilizando o Supabase como banco de dados.

> Curso Análise e Desenvolvimento de Sistemas - Fatec Itu

---

## 💻 Tecnologias Utilizadas

* HTML5
* CSS3 (utilizando framework Tailwind CSS via CDN)
* JavaScript
* Supabase
* GitHub
* GitHub Pages

---

## ⚒️ Funcionalidades

### 🔐 Login

* Autenticação de usuários.
* Controle de acesso ao sistema.
* Redirecionamento para o dashboard após login.

### 🎬 Gerenciamento de Filmes

* Cadastro de filmes.
* Listagem de filmes cadastrados.
* Visualização das informações dos filmes.
* Edição de filmes.
* Exclusão de filmes.
* Integração com banco de dados Supabase.

---

## Estrutura do Projeto

```text
MOVIEFLIX/
├── app.js
├── auth.js
├── dashboard.html
├── index.html
└── README.md
```

### Arquivos

* **index.html**: tela de login do sistema.
* **dashboard.html**: painel principal para gerenciamento dos filmes.
* **auth.js**: responsável pela autenticação dos usuários.
* **app.js**: responsável pelas funcionalidades de cadastro e gerenciamento dos filmes.
* **README.md**: documentação do projeto.

---

## Banco de Dados (Supabase)

Comando SQL utilizado:

```sql
create table generos (
  id uuid primary key default gen_random_uuid(),
  nome text not null
);
insert into generos (nome)
values
('Ação'),
('Aventura'),
('Comédia'),
('Drama'),
('Terror'),
('Suspense'),
('Fantasia'),
('Romance'),
('Ficção Científica'),
('Documentário');

create table filmes (
  id uuid primary key default gen_random_uuid(),

  titulo text not null,
  diretor text not null,
  ano integer,
  nota numeric,
  sinopse text,
  imagem text,

  genero_id uuid references generos(id)
);

alter table generos enable row level security;
alter table filmes enable row level security;

create policy "Leitura filmes"
on filmes
for select
to authenticated
using (true);

create policy "Inserir filmes"
on filmes
for insert
to authenticated
with check (true);

create policy "Excluir filmes"
on filmes
for delete
to authenticated
using (true);

create policy "Atualizar filmes"
on filmes
for update
to authenticated
using (true)
with check (true);

create policy "Leitura generos"
on generos
for select
to authenticated
using (true);

GRANT SELECT ON public.generos TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.filmes TO authenticated;
GRANT SELECT ON TABLE public.generos TO authenticated;
```

## Observações

Este projeto foi desenvolvido com fins acadêmicos para demonstrar conceitos de autenticação de usuários, manipulação de dados com JavaScript e integração com banco de dados utilizando Supabase.

## 📃 Licença
Este projeto está licenciado sobre a **Licença MIT**