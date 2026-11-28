# LinkedIn Profile Draft — Shreyansh Pandey

Draft copy to personalize and paste into LinkedIn. Written to support a Data/AI Engineering job search — front-loads role keywords for recruiter search (LinkedIn Recruiter search weighs the headline heavily) and leads with quantified impact in the About section.

## Headline options (LinkedIn limit: 220 characters)

**Option 1 — role + specialization (recommended):**
> Data Engineer | AI/ML Engineer — Building RAG & LLM Systems, Streaming Pipelines (Kafka, Spark) & Scalable Backends (FastAPI)
(127 characters)

**Option 2 — current role forward:**
> Data Engineer @ Sprouts.ai | RAG & LLM Application Architecture | Kafka, Spark, FastAPI, Elasticsearch, Kubernetes
(117 characters)

**Option 3 — outcome forward:**
> Data & AI Engineer | Turning messy data into fast, reliable pipelines and production-grade RAG/LLM systems
(109 characters)

Pick the one that matches how you want to be found: Option 1 for broad keyword coverage, Option 2 if you want current employer visible, Option 3 if you prefer a more human/outcome-driven tone.

## About section draft (~2,600 character limit, first person)

I'm a Data Engineer building distributed data platforms and production AI systems — with a growing focus on Retrieval-Augmented Generation (RAG) and LLM application architecture. I like the problems that sit at the intersection of data infrastructure and AI: making retrieval fast and relevant, making pipelines reliable at scale, and making systems observable enough to trust in production.

At Sprouts.ai, I've built and optimized real-time data pipelines with Kafka and Spark Streaming on Kubernetes, processing ~50GB/day and cutting latency from ~4 hours to under 30 minutes, alongside a recurring Spark batch pipeline handling ~700M records in ~6 hours with checkpointed failure recovery. I migrated our search infrastructure to Elasticsearch, dropping query latency from 1s to 20ms, and rebuilt our table layer on Apache Iceberg with Project Nessie for version-controlled rollback, cutting query times by 70%. On the AI side, I built a FastAPI-based enrichment service with semantic caching over Redis Stack (vector similarity search using OpenAI and Hugging Face embeddings) that cut redundant external API calls by 40% and brought response latency down from 450ms to 200ms — and I architected a centralized LLM Observability Server (FastAPI, asyncpg, PostgreSQL) that tracks per-request LLM usage and cost across our systems.

Outside of work, I built Nexus Knowledge Engine, a production-style RAG platform with authenticated multi-session conversations, async document ingestion (ARQ, Redis, MinIO), and a hybrid retrieval pipeline combining dense vector search with BM25 sparse retrieval via Reciprocal Rank Fusion and cross-encoder re-ranking — fully containerized with FastAPI, PostgreSQL, Milvus, and Docker Compose. I built a retrieval eval harness for it that showed cross-encoder reranking hurt version-sensitive queries at ~250x the latency, so I added document-aware selection that raised MRR for both RRF and reranked retrieval. I also built an incremental DuckDB-based data warehouse with a Bronze/Silver/Gold medallion architecture, idempotent ingestion, fuzzy entity resolution, and 37 automated tests, plus semantic search over the resulting dataset, and Opinion Miner Pro, an aspect-based sentiment engine (spaCy dependency parsing, F1 0.906) that breaks reviews down by what people liked or didn't, not just overall sentiment.

My core stack: Python, SQL, FastAPI, Kafka, Spark, Airflow, Iceberg, PostgreSQL, Redis, Elasticsearch, Milvus, Docker, Kubernetes, LangChain, and the OpenAI/Groq APIs. I'm currently open to Data Engineering and AI/ML Engineering roles where I can keep working on that overlap between data infrastructure and applied AI — feel free to reach out.

(Character count: ~2,250 — leaves some room to add a personal detail or specific role interest if you'd like.)

## Recruiter-search keyword appendix

Weave these naturally into your headline, About, and Experience/Skills sections — LinkedIn's recruiter search and job-match algorithms index on exact phrase matches:

- **Role titles:** Data Engineer, AI Engineer, ML Engineer, AI/ML Engineer, Machine Learning Engineer
- **AI/LLM:** RAG, Retrieval-Augmented Generation, LLM, Large Language Models, LLM Observability, Prompt Engineering, Vector Database, Semantic Search, Embeddings
- **Data engineering:** Kafka, Apache Kafka, Spark, PySpark, Spark Streaming, Airflow, Apache Airflow, Apache Iceberg, Delta Lake, Databricks, ETL
- **Backend:** FastAPI, Python, SQL, REST API, AsyncIO
- **Databases/search:** PostgreSQL, Elasticsearch, Redis, Milvus, MongoDB
- **Infra:** Docker, Kubernetes, AWS, Azure, GCP, CI/CD

## Notes
- Unlike the portfolio site (which computes "years of experience" dynamically from your Sprouts.ai start date), this LinkedIn text is static — the draft intentionally avoids stating a specific year count so it won't go stale; update it yourself if you want a number here.
- The About draft omits your phone number by design, matching the same public-contact decision made on the portfolio site — LinkedIn already provides a private messaging channel.
- Update the "Experience" section on your LinkedIn profile itself with the same bullet points used on the portfolio site (`src/content/resume.ts`) so both surfaces stay consistent.
- Consider requesting 1–2 recommendations from your manager/teammates at Sprouts.ai — recommendations are a strong trust signal for recruiters and currently missing from your resume/profile.
