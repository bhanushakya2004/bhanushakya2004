<h1 align="center">Hi 👋, I'm Bhanu Shakya</h1>
<h3 align="center">AI Engineer building agentic systems, RAG pipelines, and knowledge-graph infrastructure</h3>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=bhanushakya2004&label=Profile%20views&color=0e75b6&style=flat" alt="bhanushakya2004" />
  <a href="https://linkedin.com/in/bhanu-shakya-081a8a212"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white" /></a>
  <a href="mailto:work.bhanu2004@gmail.com"><img src="https://img.shields.io/badge/Email-D14836?style=flat&logo=gmail&logoColor=white" /></a>
</p>

- 💼 **AI Engineer** @ [Innoflexion Technologies](https://innoflexion.com/) — building production agentic AI & data platforms
- 🔭 Currently building **[Nexus MCP](<NEXUS_MCP_REPO_URL>)** — a temporal-knowledge-graph PM platform for AI coding agents
- 🌱 Deepening: **agentic system design, knowledge graphs, and backend infra at scale**
- 🏆 Smart India Hackathon (SIH) National Finalist — Top 6 nationwide, Grand Finale at IIT Hyderabad
- 👯 Open to collaborating on interesting agentic/RAG/dev-tooling projects
- 📫 Reach me at **work.bhanu2004@gmail.com**

---

### 💼 Experience

**AI Engineer** @ [Innoflexion Technologies](https://innoflexion.com/) · *Jun 2025 – Present*
*(Started as an intern during final year of B.Tech, converted to full-time AI Engineer after graduating)*

- Designed and built a **conversational analytics AI agent** (natural language → SQL) that queries live relational databases (PostgreSQL, MSSQL, Oracle) and flat-file/Parquet datasets through a single unified agent interface, built on the **Agno** agent framework.
- Implemented **long-term agent memory** as a temporal knowledge graph (**Neo4j + Graphiti**), including migrating the embedding layer to **AWS Bedrock (Titan)** embeddings.
- Built a **semantic query cache** that recognizes previously-answered natural language questions and short-circuits redundant LLM/DB round-trips, reducing latency and cost for repeated query patterns.
- Built an **OCR + document ingestion pipeline** (Mistral OCR) with hybrid full-text + vector (pgvector) retrieval for unstructured documents and email content.
- Built a **multi-source data connector** handling database, flat-file, and mailbox ingestion, orchestrated with **Apache Airflow**, landing on a shared Parquet-based data layer.
- Deployed and operated backend services with **FastAPI**, **Docker**, and **AWS Fargate**; used **Redis** for caching/session state; exposed agent tools to external clients via **FastMCP** (Model Context Protocol).
- Stack: `Python` · `FastAPI` · `PostgreSQL + pgvector` · `Neo4j` · `Redis` · `Apache Airflow` · `Docker` · `AWS (Bedrock, Fargate)` · `Agno` · `FastMCP`

---

### 🚀 Featured Project: Nexus MCP

**Org-wide Agentic PM & Temporal Knowledge Graph Platform for AI Coding Agents**
*(Antigravity, Claude Code, Cursor, Codex)*

Every org, project, and developer gets a role-scoped AI chatbot backed by a living, **commit-verified** temporal knowledge graph — fed automatically by coding agents at session end, so teams stop paying twice for the same work.

- 🧠 **LLM-free direct Cypher ingestion** — deterministic, no hallucinated graph writes
- 🗄️ **Dual-DB storage**: PostgreSQL 16 + pgvector (relational/vector) and Neo4j AuraDB (temporal knowledge graph)
- ✅ **Ground-truth verification** — knowledge graph claims are checked against real Git commit history, not agent self-reporting
- 🔐 **Multi-layer RBAC** — parameterized tenant-rooted Cypher traversals + OPA/Rego policy engine, row-level security via tenant-scoped Postgres sessions
- 🔌 **MCP-native** — FastMCP SSE server with JWT-secured handshake, tested live against Claude Desktop and Cursor's MCP client
- 📦 **One-command onboarding** — `npx @nexusmcp/cli init` scaffolds `.mcp.json` with credential shielding
- ☁️ Deploying to **Azure**; currently running on **Neo4j AuraDB** + containerized PostgreSQL

```bash
# Start all services: FastAPI API, PostgreSQL 16 + pgvector, Neo4j 5.24
docker compose up --build -d
curl http://localhost:8000/health
```

**Stack:** `FastAPI` · `PostgreSQL + pgvector` · `Neo4j` · `FastMCP` · `Redis` · `OPA/Rego` · `React` · `Docker` · `Azure`
**Repo:** [<NEXUS_MCP_REPO_URL>](<NEXUS_MCP_REPO_URL>)

---

### 🛠️ Languages & Tools

<p align="left">
<a href="https://www.python.org" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg" width="40" height="40"/></a>
<a href="https://fastapi.tiangolo.com" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/fastapi/fastapi-original.svg" width="40" height="40"/></a>
<a href="https://aws.amazon.com" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" width="40" height="40"/></a>
<a href="https://www.docker.com/" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original-wordmark.svg" width="40" height="40"/></a>
<a href="https://redis.io" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg" width="40" height="40"/></a>
<a href="https://airflow.apache.org" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/apacheairflow/apacheairflow-original.svg" width="40" height="40"/></a>
<a href="https://neo4j.com" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/neo4j/neo4j-original.svg" width="40" height="40"/></a>
<a href="https://cloud.google.com" target="_blank"><img src="https://www.vectorlogo.zone/logos/google_cloud/google_cloud-icon.svg" width="40" height="40"/></a>
<a href="https://firebase.google.com/" target="_blank"><img src="https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg" width="40" height="40"/></a>
<a href="https://www.postgresql.org" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original-wordmark.svg" width="40" height="40"/></a>
<a href="https://www.mongodb.com/" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original-wordmark.svg" width="40" height="40"/></a>
<a href="https://reactjs.org/" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" width="40" height="40"/></a>
<a href="https://git-scm.com/" target="_blank"><img src="https://www.vectorlogo.zone/logos/git-scm/git-scm-icon.svg" width="40" height="40"/></a>
<a href="https://www.linux.org/" target="_blank"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg" width="40" height="40"/></a>
</p>

<p align="left">
<img src="https://img.shields.io/badge/AWS%20Bedrock-232F3E?style=for-the-badge&logo=amazonaws&logoColor=FF9900" />
<img src="https://img.shields.io/badge/Agno-black?style=for-the-badge" />
<img src="https://img.shields.io/badge/FastMCP-black?style=for-the-badge" />
<img src="https://img.shields.io/badge/pgvector-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" />
<img src="https://img.shields.io/badge/AWS%20Fargate-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white" />
<img src="https://img.shields.io/badge/Vertex%20AI-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white" />
<img src="https://img.shields.io/badge/Cloud%20Run-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white" />
</p>

---

### 🌐 Connect with me

<p align="left">
<a href="https://linkedin.com/in/bhanu-shakya-081a8a212" target="_blank"><img align="center" src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/linked-in-alt.svg" alt="bhanu-shakya-081a8a212" height="30" width="40" /></a>
<a href="https://twitter.com/bhanushakya2004" target="_blank"><img align="center" src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/twitter.svg" alt="bhanushakya2004" height="30" width="40" /></a>
<a href="https://www.leetcode.com/bhanu_shakya" target="_blank"><img align="center" src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/leet-code.svg" alt="bhanu_shakya" height="30" width="40" /></a>
</p>
