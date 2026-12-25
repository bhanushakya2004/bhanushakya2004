# Bhanu Shakya

**AI Engineer** building production agent harnesses, MCP servers, generative React UI protocols, and sandboxed code-execution runtimes.

[![Portfolio](https://img.shields.io/badge/Portfolio-GitHub%20Pages-0EA5E9?style=flat-square&logo=githubpages&logoColor=white)](https://bhanushakya2004.github.io/bhanushakya2004/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/bhanu-shakya-081a8a212)
[![X](https://img.shields.io/badge/X-@bhanushakya2004-000000?style=flat-square&logo=x&logoColor=white)](https://x.com/bhanushakya2004)
[![Email](https://img.shields.io/badge/Email-work.bhanu2004%40gmail.com-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:work.bhanu2004@gmail.com)

---

### About

- **Role:** Full-Time **AI Engineer** at [Innoflexion Technologies](https://innoflexion.com/) (7 months full-time following a 10-month AI Engineer internship — **1.5+ years** shipping production agentic backends and data systems).
- **Focus Areas:** Stateful agent harnesses, Model Context Protocol (`FastMCP` / Streamable HTTP), agent-to-UI generative React rendering, sandboxed LLM code execution (`workerd` V8 isolates), temporal knowledge graphs (`Graphiti` + `Neo4j`), and hybrid RAG pipelines.
- **Featured Open-Source Build:** [**CodeOnTheFly**](https://github.com/bhanushakya2004/CodeOnTheFly) — TypeScript Code-Mode agent harness powered by **LangGraph.js**, **Amazon Bedrock**, **MCP**, and **Cloudflare Dynamic Workers**.
- **Recognition:** **Smart India Hackathon (SIH) National Finalist** — Top 6 nationwide, Grand Finale at **IIT Hyderabad**.

---

### Experience

#### **Innoflexion Technologies** — **AI Engineer** *(Full-Time · 7 months)*
*Promoted from AI Engineer Intern (10 months) · Total tenure: ~17 months*

- **Agent Harness & Orchestration:** Designed and built stateful agent harnesses coordinating multi-turn planning, tool execution, memory retrieval, and deterministic safety boundaries across internal AI applications.
- **Agent-to-UI Generative Rendering:** Implemented an **agent-to-UI protocol** enabling backend agents to emit structured UI payloads rendered dynamically inside **React** interfaces at runtime.
- **Production MCP Servers (`FastMCP`):** Built custom **FastMCP** servers exposing enterprise databases, internal services, and domain workflows cleanly to AI agents.
- **NL-to-SQL Analytics Agent:** Engineered a natural-language-to-SQL agent querying **PostgreSQL**, **MSSQL**, **Oracle**, and **Parquet** datasets via the **Agno** framework, paired with a **semantic query cache** to eliminate redundant LLM and database round trips.
- **Long-Term Memory & Knowledge Graph (`Neo4j + Graphiti`):** Built persistent temporal agent memory backed by **Neo4j** and **Graphiti**, including migrating embeddings to **AWS Bedrock (Titan)**.
- **Document Ingestion & Hybrid RAG:** Built a **Mistral OCR** document ingestion and email indexing pipeline backed by **Apache Airflow** and hybrid full-text + vector (**pgvector**) retrieval.
- **Cloud & API Infrastructure:** Operated containerized services with **FastAPI**, **Docker**, **Redis**, and **AWS Fargate**.

---

### Featured Project

#### [**CodeOnTheFly**](https://github.com/bhanushakya2004/CodeOnTheFly) — Code-Mode AI Agent Harness with Cloudflare Dynamic Workers

Open-source TypeScript reference harness demonstrating how an LLM writes and executes JavaScript safely at runtime inside ephemeral **V8 isolates** instead of passing bulky intermediate records back through model context.

- **9-Node LangGraph.js Orchestration (`StateGraph`):** Explicit lifecycle (`intake -> build_context -> discover -> agent -> validate_code -> execute_tools -> classify -> respond -> finalize`) with transient retry policies, bounded self-correction, and split SQLite persistence (`checkpoints.db` + SHA-256 hash-chained immutable `audit_events` + `code_artifacts` stored before validation).
- **Direct Amazon Bedrock (`@langchain/aws`):** Calls `us.anthropic.claude-sonnet-5` via `ChatBedrockConverse` over SigV4, streaming model reasoning blocks, token usage, and generated code in real time over Server-Sent Events (SSE).
- **Isolated Cloudflare Dynamic Workers (`workerd` + `@cloudflare/codemode`):** Compiles Gateway MCP schemas into `codemode.*` TypeScript declarations and executes LLM-written `async () => { ... }` logic inside fresh server-side V8 isolates (`globalOutbound: null`, zero secrets, 30 s timeout, 20-subcall cap) verified against real `workerd` isolation tests (`S-01`–`S-07`).
- **Fail-Closed MCP Capability Gateway:** Enforces Origin validation, streaming byte caps (256 KB), constant-time Bearer auth (`timingSafeEqual`), 60 s HMAC `x-grant` per-run tokens, Zod schemas, and deterministic pricing/discount/tax/FX rules (`calc_pricing_plans`, `calc_tax_and_promos`, `calc_fx_rates`, `calc_customer_accounts`).
- **Chat + "Behind the Scenes" Workbench (`React + Vite + Nginx`):** Clean chat workspace with an expandable **Behind the Scenes** 6-node architecture visualizer displaying generated JavaScript, AST validation status, and live `workerd` V8 execution output.
- **Verification:** `47/47` automated unit, contract, SQLite restart, real `workerd` isolation, and SSE E2E tests running in TypeScript & containerized across 4 Docker Compose services.

---

### Core Engineering Stack

| Domain | Technologies |
|---|---|
| **Agent Systems & Protocols** | `LangGraph.js`, `Agno`, `MCP (FastMCP & Streamable HTTP)`, `Agent-to-UI Protocol`, `Amazon Bedrock`, `Hybrid RAG` |
| **Sandboxing & Security** | `Cloudflare Dynamic Workers (workerd)`, `@cloudflare/codemode`, `V8 Isolates`, `HMAC Per-Run Grants`, `acorn AST Guard` |
| **Languages & Frameworks** | `Python`, `TypeScript`, `FastAPI`, `Node.js`, `React`, `Vite` |
| **Data, Memory & Pipelines** | `PostgreSQL (pgvector)`, `Neo4j`, `Graphiti`, `Redis`, `Apache Airflow`, `SQLite`, `Parquet` |
| **Cloud & Infrastructure** | `AWS (Bedrock, Fargate)`, `Docker`, `Nginx`, `Git`, `Linux` |
