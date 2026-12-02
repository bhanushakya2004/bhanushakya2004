<h1 align="center">Bhanu Shakya</h1>
<h3 align="center">AI Engineer building agentic systems, sandboxed code-execution harnesses, RAG pipelines, and knowledge-graph infrastructure</h3>

<p align="center">
  <a href="https://linkedin.com/in/bhanu-shakya-081a8a212"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://x.com/bhanushakya2004"><img src="https://img.shields.io/badge/X-@bhanushakya2004-000000?style=flat-square&logo=x&logoColor=white" alt="X" /></a>
  <a href="mailto:work.bhanu2004@gmail.com"><img src="https://img.shields.io/badge/Email-work.bhanu2004%40gmail.com-D14836?style=flat-square&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

- **Role:** AI Engineer at [Innoflexion Technologies](https://innoflexion.com/) — building production agentic AI and data platforms.
- **Currently building:** [**CodeOnTheFly**](https://github.com/bhanushakya2004/CodeOnTheFly) — an open-source TypeScript dynamic agent harness where LLMs compose analytical programs and execute them inside isolated Cloudflare Dynamic Workers (V8 isolates) over MCP.
- **Focus areas:** Agentic harness design, capability-based sandbox security, temporal knowledge graphs, OpenTelemetry observability, and scalable backend infrastructure.
- **Recognition:** Smart India Hackathon (SIH) National Finalist — Top 6 nationwide, Grand Finale at IIT Hyderabad.
- **Collaboration:** Open to collaborating on agentic systems, MCP tooling, RAG architectures, and developer infrastructure — reach me at **work.bhanu2004@gmail.com**.

---

### Experience

**AI Engineer** @ [Innoflexion Technologies](https://innoflexion.com/) · *Jun 2025 – Present*

- Designed and built a **conversational analytics AI agent** (natural language → SQL) querying live relational databases (PostgreSQL, MSSQL, Oracle) and flat-file/Parquet datasets through a unified interface on the **Agno** framework.
- Implemented **long-term agent memory** as a temporal knowledge graph (**Neo4j + Graphiti**), including migrating the embedding layer to **AWS Bedrock (Titan)**.
- Built a **semantic query cache** to recognize previously answered natural-language queries and short-circuit redundant LLM/database round trips, reducing latency and inference cost.
- Engineered an **OCR and document ingestion pipeline** (Mistral OCR) with hybrid full-text + vector (**pgvector**) retrieval across unstructured documents and email content.
- Built a **multi-source data connector** for relational databases, flat files, and mailbox ingestion orchestrated with **Apache Airflow**, landing on a unified Parquet data layer.
- Deployed and operated backend services using **FastAPI**, **Docker**, and **AWS Fargate**, with **Redis** for caching/session state and **FastMCP** to expose agent tools over MCP.
- **Stack:** `Python` · `FastAPI` · `PostgreSQL + pgvector` · `Neo4j` · `Redis` · `Apache Airflow` · `Docker` · `AWS (Bedrock, Fargate)` · `Agno` · `FastMCP`

---

### Featured Projects

#### [CodeOnTheFly](https://github.com/bhanushakya2004/CodeOnTheFly) — Dynamic Agent Harness with Cloudflare Code Mode *(Active Build)*

An open-source, learning-first TypeScript harness exploring how AI agents safely compose data workflows in JavaScript inside ephemeral **V8 isolates**, measured reproducibly against traditional MCP tool calling.

- **Explicit Orchestration:** Stateful **LangGraph.js (`StateGraph`)** host in Node.js with checkpointing, deterministic context budgeting, static code validation, human-in-the-loop approvals (`interrupt()`), and separate transient-retry vs semantic-correction loops.
- **Sandboxed Code Execution:** Runs untrusted LLM-generated JavaScript in **Cloudflare Dynamic Workers** (`@cloudflare/codemode`, `globalOutbound: null`, zero secrets in isolate `env`) communicating strictly via unforgeable Workers RPC stubs.
- **Single Policy Boundary:** **Capability Gateway** over **MCP (Streamable HTTP)** enforcing caller authentication, per-run grant tokens, read-only SQL guards, row/byte/time caps, and audit trails across PostgreSQL, Loki/logs, and filesystem connectors.
- **Local Persistence & End-to-End Telemetry:** Split SQLite stores (LangGraph checkpoints + immutable hash-addressed code artifacts and hash-chained audit logs) paired with **OpenTelemetry** traces, metrics, and structured logs in **Grafana / Tempo / Loki / Prometheus**.
- **Stack:** `TypeScript` · `Node.js` · `LangGraph.js` · `Cloudflare Workers` · `Amazon Bedrock` · `MCP` · `PostgreSQL` · `SQLite` · `OpenTelemetry` · `Grafana`

#### Nexus MCP — Org-wide Agentic PM & Temporal Knowledge Graph Platform for AI Coding Agents

*(Antigravity, Claude Code, Cursor, Codex)*

Provides organizations, projects, and developers with a role-scoped AI assistant backed by a living, **commit-verified** temporal knowledge graph updated automatically by coding agents at session end.

- **Deterministic Ingestion:** LLM-free direct Cypher ingestion eliminates hallucinated graph writes.
- **Dual-DB Storage:** PostgreSQL 16 + `pgvector` (relational/vector) paired with Neo4j AuraDB (temporal knowledge graph).
- **Ground-Truth Verification:** Validates knowledge-graph claims against actual Git commit history rather than agent self-reporting.
- **Multi-Layer RBAC:** Parameterized tenant-rooted Cypher traversals, **OPA/Rego** policy enforcement, and row-level security via tenant-scoped PostgreSQL sessions.
- **MCP-Native & Zero-Friction Onboarding:** FastMCP SSE server with JWT handshake (tested live with Claude Desktop and Cursor), plus `npx @nexusmcp/cli init` for `.mcp.json` scaffolding with credential shielding.
- **Deployment:** Deploying to **Azure**; running on **Neo4j AuraDB** and containerized PostgreSQL.
- **Stack:** `FastAPI` · `PostgreSQL + pgvector` · `Neo4j` · `FastMCP` · `Redis` · `OPA/Rego` · `React` · `Docker` · `Azure`

---

### Tech Stack

<p align="left">
  <a href="https://www.python.org" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg" alt="Python" width="38" height="38"/></a>
  <a href="https://www.typescriptlang.org" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" alt="TypeScript" width="38" height="38"/></a>
  <a href="https://nodejs.org" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" alt="Node.js" width="38" height="38"/></a>
  <a href="https://fastapi.tiangolo.com" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/fastapi/fastapi-original.svg" alt="FastAPI" width="38" height="38"/></a>
  <a href="https://react.dev" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" alt="React" width="38" height="38"/></a>
  <a href="https://workers.cloudflare.com" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/cloudflareworkers/cloudflareworkers-original.svg" alt="Cloudflare Workers" width="38" height="38"/></a>
  <a href="https://www.cloudflare.com" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/cloudflare/cloudflare-original.svg" alt="Cloudflare" width="38" height="38"/></a>
  <a href="https://aws.amazon.com" target="_blank"><img src="https://www.vectorlogo.zone/logos/amazon_aws/amazon_aws-icon.svg" alt="AWS" width="38" height="38"/></a>
  <a href="https://azure.microsoft.com" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg" alt="Azure" width="38" height="38"/></a>
  <a href="https://cloud.google.com" target="_blank"><img src="https://www.vectorlogo.zone/logos/google_cloud/google_cloud-icon.svg" alt="Google Cloud" width="38" height="38"/></a>
  <a href="https://www.postgresql.org" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" width="38" height="38"/></a>
  <a href="https://neo4j.com" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/neo4j/neo4j-original.svg" alt="Neo4j" width="38" height="38"/></a>
  <a href="https://www.sqlite.org" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/sqlite/sqlite-original.svg" alt="SQLite" width="38" height="38"/></a>
  <a href="https://redis.io" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg" alt="Redis" width="38" height="38"/></a>
  <a href="https://airflow.apache.org" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/apacheairflow/apacheairflow-original.svg" alt="Apache Airflow" width="38" height="38"/></a>
  <a href="https://www.docker.com" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg" alt="Docker" width="38" height="38"/></a>
  <a href="https://opentelemetry.io" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/opentelemetry/opentelemetry-original.svg" alt="OpenTelemetry" width="38" height="38"/></a>
  <a href="https://grafana.com" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/grafana/grafana-original.svg" alt="Grafana" width="38" height="38"/></a>
  <a href="https://prometheus.io" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/prometheus/prometheus-original.svg" alt="Prometheus" width="38" height="38"/></a>
  <a href="https://git-scm.com" target="_blank"><img src="https://www.vectorlogo.zone/logos/git-scm/git-scm-icon.svg" alt="Git" width="38" height="38"/></a>
  <a href="https://www.linux.org" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg" alt="Linux" width="38" height="38"/></a>
</p>

<p align="left">
  <img src="https://img.shields.io/badge/LangGraph.js-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white" alt="LangGraph.js" />
  <img src="https://img.shields.io/badge/Cloudflare%20Workers-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white" alt="Cloudflare Workers" />
  <img src="https://img.shields.io/badge/Model%20Context%20Protocol-111111?style=for-the-badge" alt="MCP" />
  <img src="https://img.shields.io/badge/AWS%20Bedrock-232F3E?style=for-the-badge&logo=amazonaws&logoColor=FF9900" alt="AWS Bedrock" />
  <img src="https://img.shields.io/badge/AWS%20Fargate-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white" alt="AWS Fargate" />
  <img src="https://img.shields.io/badge/Agno-111111?style=for-the-badge" alt="Agno" />
  <img src="https://img.shields.io/badge/FastMCP-111111?style=for-the-badge" alt="FastMCP" />
  <img src="https://img.shields.io/badge/pgvector-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="pgvector" />
  <img src="https://img.shields.io/badge/OPA%20%2F%20Rego-566366?style=for-the-badge" alt="OPA/Rego" />
  <img src="https://img.shields.io/badge/Vertex%20AI-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white" alt="Vertex AI" />
  <img src="https://img.shields.io/badge/Cloud%20Run-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white" alt="Cloud Run" />
</p>
