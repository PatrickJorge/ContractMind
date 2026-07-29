# ContractMind 🧠

ContractMind é uma aplicação web completa e profissional (desenvolvida como estudo de caso) que utiliza Inteligência Artificial (LLMs) para analisar contratos jurídicos em formato PDF. 

O sistema extrai o texto do documento, processa os dados através de IA generativa (OpenAI, Groq ou Ollama) e retorna insights cruciais de forma estruturada: resumos executivos, riscos jurídicos, cláusulas importantes, multas, prazos e uma tradução de "juridiquês" para linguagem simples.

---

## 🏗️ Arquitetura e Tech Stack

O projeto segue uma arquitetura moderna conteinerizada, separando claramente as responsabilidades de Frontend, Backend e Persistência de Dados.

### Frontend
- **Framework:** React 18 com TypeScript, empacotado via Vite.
- **Estilização:** CSS Modules (Vanilla CSS com variáveis customizadas para um design Premium Dark Mode).
- **Ícones:** Lucide React.
- **Servidor:** Nginx (dentro do contêiner Docker, multi-stage build).

### Backend
- **Framework:** ASP.NET Core 8 Web API.
- **Linguagem:** C#.
- **Processamento de PDF:** `iText7` (padrão ouro para extração de texto em C#).
- **Integração IA:** Implementação Agnóstica via `HttpClient` direto, permitindo integração fácil com OpenAI, Groq (Llama 3), Ollama, ou qualquer endpoint compatível, sem acoplamento a SDKs restritivos.
- **ORM:** Entity Framework Core (com migração automática via `EnsureCreated` no startup para simplificar o ambiente de testes).

### Banco de Dados & Infraestrutura
- **Database:** PostgreSQL 15.
- **Orquestração:** Docker e Docker Compose.

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- Docker e Docker Compose instalados na máquina.
- Uma chave de API (Groq, OpenAI) ou um servidor local Ollama rodando.

### Passos

1. **Clone o repositório** e acesse a raiz do projeto.
2. **Configure a IA:** Abra o arquivo `docker-compose.yml` e na seção do serviço `backend`, insira as credenciais do provedor de IA escolhido.

   **Exemplo com Groq (Gratuito e Rápido):**
   ```yaml
   environment:
     - OPENAI_API_KEY=gsk_sua_chave_aqui
     - OPENAI_BASE_URL=https://api.groq.com/openai/v1
     - OPENAI_MODEL=llama-3.1-8b-instant
   ```
   **Exemplo com Ollama (Local/Privado):**
   ```yaml
   environment:
     - OPENAI_API_KEY=ollama
     - OPENAI_BASE_URL=http://host.docker.internal:11434/v1
     - OPENAI_MODEL=llama3
   ```

3. **Suba os contêineres:**
   No terminal, execute o seguinte comando na raiz do projeto:
   ```bash
   docker compose up --build -d
   ```

4. **Acesse a Aplicação:**
   - **Frontend (Interface do Usuário):** [http://localhost:3000](http://localhost:3000)
   - **Backend (Documentação Swagger API):** [http://localhost:8081/swagger](http://localhost:8081/swagger)

---

## 🧠 Destaques de Estudo e Decisões de Arquitetura

Como este projeto tem foco educacional, algumas decisões técnicas notáveis foram tomadas:

1. **Integração Agnóstica de IA:** Em vez de depender do SDK `Azure.AI.OpenAI` que muitas vezes possui restrições de rotas para APIs de terceiros (como Groq), optamos por criar uma chamada crua usando `HttpClient`. Isso permite usar *qualquer* provedor compatível com a especificação da OpenAI, provendo extrema flexibilidade.
2. **Docker Multi-Stage Build:** O `Dockerfile` do Frontend utiliza uma abordagem multi-estágio: ele utiliza a imagem do Node.js para rodar a build (compilação do TypeScript/Vite), mas o resultado final é copiado para uma imagem enxuta do **Nginx**. O container final possui apenas dezenas de megabytes, sendo altamente performático.
3. **Gerenciamento Elegante de Exceções e Respostas JSON:** Foi utilizado System Prompting agressivo (`"responda EXATAMENTE neste formato JSON, sem Markdown"`) aliado a rotinas em C# que sanitizam eventuais resíduos de markdown (como as famosas crases ` ```json `) antes de desserializar o objeto de forma segura usando `System.Text.Json`.

---
