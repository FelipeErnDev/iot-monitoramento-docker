# Sistema de Monitoramento de Sensores IoT

## Descrição do Projeto

Este projeto consiste em uma aplicação multicontainer desenvolvida utilizando Docker e Docker Compose para simular uma infraestrutura de monitoramento de sensores IoT.

A aplicação permite:

- cadastrar sensores IoT;
- visualizar sensores cadastrados;
- armazenar informações em banco de dados PostgreSQL;
- executar frontend, backend e banco de dados em containers separados.

O objetivo do projeto é demonstrar conceitos de Cloud Computing, DevOps e conteinerização utilizando múltiplos containers conectados entre si.

---

# Tecnologias Utilizadas

## Frontend
- React
- Vite
- Axios

## Backend
- Node.js
- Express
- PostgreSQL (pg)
- Cors
- Dotenv

## Banco de Dados
- PostgreSQL 16

## DevOps / Containers
- Docker
- Docker Compose

---

# Arquitetura da Aplicação

```txt
Frontend React
      ↓
Backend Node.js API
      ↓
PostgreSQL Database
```

A aplicação é composta por 3 containers:

| Container | Função |
|---|---|
| frontend | Interface React |
| backend | API Node.js |
| postgres | Banco de dados PostgreSQL |

---

# Estrutura do Projeto

```txt
trabalho-docker/
├── frontend/
├── backend/
├── docker-compose.yml
├── README.md
└── evidencias/
```

---

# Portas Utilizadas

| Serviço | Porta |
|---|---|
| Frontend React | 5173 |
| Backend Node.js | 3000 |
| PostgreSQL | 5432 |

---

# Variáveis de Ambiente

Arquivo utilizado:

```txt
backend/.env
```

Conteúdo:

```env
DB_USER=postgres
DB_HOST=postgres
DB_NAME=clientesdb
DB_PASSWORD=postgres
DB_PORT=5432
```

---

# Docker Compose

O Docker Compose é responsável por:

- criar os containers;
- criar rede entre containers;
- configurar volumes;
- conectar backend e banco de dados;
- subir toda a aplicação automaticamente.

---

# Como Executar o Projeto

## 1. Clonar Repositório

```bash
git clone https://github.com/felipeerndev/iot-monitoramento-docker.git
```

---

## 2. Entrar na Pasta

```bash
cd iot-monitoramento-docker
```

---

## 3. Executar Containers

```bash
docker compose up --build
```

---

# Acessar Aplicação

## Frontend

```txt
http://localhost:5173
```

## Backend

```txt
http://localhost:3000/sensores
```

---

# Comandos Docker Utilizados

## Subir containers

```bash
docker compose up
```

## Subir com build

```bash
docker compose up --build
```

## Derrubar containers

```bash
docker compose down
```

## Ver containers ativos

```bash
docker ps
```

## Ver imagens

```bash
docker images
```

## Ver volumes

```bash
docker volume ls
```

---

# Persistência de Dados

O banco PostgreSQL utiliza volume Docker:

```txt
postgres_data
```

Mesmo após reinicialização dos containers, os dados permanecem armazenados.

---

# DockerHub

Imagens publicadas:

- frontend
- backend

DockerHub utilizado para armazenamento das imagens Docker do projeto.

---

# Evidências

A pasta `evidencias/` contém prints de:

- aplicação funcionando;
- docker build;
- docker images;
- docker compose up;
- docker ps;
- comunicação entre containers;
- persistência dos dados;
- docker volume ls;
- docker push;
- página pública DockerHub.

---

# Autor

Felipe Ern
