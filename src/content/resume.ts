import type {
  Contact,
  Education,
  Experience,
  Project,
  SkillCategory,
  Stat,
} from "@/types/resume";
import { EXPERIENCE_START, getYearsOfExperience } from "@/lib/date";

const yearsOfExperience = getYearsOfExperience(EXPERIENCE_START);

export const person = {
  name: "Shreyansh Pandey",
  title: "Data Engineer | AI/ML Engineer",
  eyebrow: "DATA ENGINEER · AI/ML ENGINEER",
  summary: `I build the data infrastructure production AI systems run on — streaming pipelines that don't fall over, search that returns in milliseconds, and retrieval systems that make LLMs reliable enough to ship. ${yearsOfExperience} years across streaming architectures, search infrastructure, and scalable system design, with a growing focus on RAG and LLM application architecture.`,
};

export const heroStats: Stat[] = [
  { value: yearsOfExperience, label: "years in data & AI engineering" },
  { value: "~50GB", label: "processed per day in real-time pipelines" },
  { value: "70%", label: "faster queries after Iceberg migration" },
  { value: "40%", label: "fewer redundant LLM API calls" },
];

export const experience: Experience = {
  role: "Data Engineer",
  company: "Sprouts.ai",
  period: "May 2024 – Present",
  bullets: [
    [
      { text: "Built and optimized real-time data pipelines using " },
      { text: "Kafka and Spark Streaming", emphasis: true },
      { text: " on Kubernetes, processing " },
      { text: "~50GB/day", emphasis: true },
      { text: " with latency improved from ~4 hours to " },
      { text: "under 30 minutes", emphasis: true },
      {
        text: "; also built a recurring Spark batch pipeline processing ",
      },
      { text: "~700M records in ~6 hours", emphasis: true },
      { text: " with checkpointing for failure recovery." },
    ],
    [
      {
        text: "Engineered and maintained Apache Airflow DAGs for ETL workflows; implemented retry mechanisms and alerting, cutting manual monitoring effort and improving pipeline reliability.",
      },
    ],
    [
      { text: "Built and managed " },
      { text: "Apache Iceberg", emphasis: true },
      { text: " tables with partitioning and schema evolution support, cutting query times by " },
      { text: "70%", emphasis: true },
      {
        text: " versus traditional Parquet tables; integrated Project Nessie for version-controlled rollback and organized the underlying data lake across Azure Blob Storage and GCS.",
      },
    ],
    [
      {
        text: "Built a FastAPI-based data enrichment service with semantic caching via Redis Stack (vector similarity search using OpenAI and Hugging Face embeddings), catching near-duplicate requests that exact-match caching would miss; cut redundant external API calls by ",
      },
      { text: "40%", emphasis: true },
      { text: " and reduced response latency from " },
      { text: "450ms to 200ms", emphasis: true },
      { text: "." },
    ],
    [
      { text: "Migrated datasets to Elasticsearch and optimized index mappings, cutting search query latency from " },
      { text: "1s to 20ms", emphasis: true },
      { text: ", and supporting filtering and keyword-based retrieval." },
    ],
    [
      {
        text: "Architected a centralized LLM Observability Server (FastAPI, asyncpg) ingesting per-request LLM usage metrics via a batch API with an in-memory batching layer (dual flush triggers, automatic re-queuing) persisting to PostgreSQL with idempotent ON CONFLICT writes; implemented server-side cost computation, API-key authentication, and Prometheus-format /metrics and /health endpoints for Kubernetes readiness, containerized with Docker.",
      },
    ],
  ],
};

export const projects: Project[] = [
  {
    name: "Nexus Knowledge Engine",
    year: "2026",
    url: "https://github.com/Shreyansh3700/nexus-rag",
    summary:
      "A production-grade RAG platform for querying your own documents — authenticated multi-session chat, background document ingestion, hybrid retrieval, and real-time streaming answers.",
    highlights: [
      [
        { text: "Async ingestion pipeline (ARQ, Redis, MinIO) processing " },
        { text: "PDF, DOCX, TXT, Markdown, and CSV", emphasis: true },
        { text: " documents in the background, preserving page-level metadata through parsing, chunking, embedding generation, and vector indexing." },
      ],
      [
        { text: "Hybrid retrieval combining dense vector search with " },
        { text: "BM25 sparse retrieval", emphasis: true },
        { text: " via Reciprocal Rank Fusion (RRF) and Cross-Encoder re-ranking for citation-aware responses, built on a pluggable embedding/reranker architecture via dependency inversion." },
      ],
      [
        { text: "Secure JWT authentication, persistent conversation history and citation metadata in PostgreSQL, and " },
        { text: "real-time token streaming via SSE", emphasis: true },
        { text: " for low-latency interactions." },
      ],
      [
        { text: "Fully containerized with Docker Compose — FastAPI, PostgreSQL, Milvus, Redis, ARQ workers, MinIO, and etcd." },
      ],
    ],
    tags: [
      "FastAPI",
      "LangChain",
      "OpenAI",
      "Milvus",
      "PostgreSQL",
      "Redis",
      "ARQ",
      "MinIO",
      "Docker Compose",
    ],
  },
  {
    name: "Incremental ARR Data Warehouse & Semantic Search Pipeline",
    year: "2026",
    url: "https://github.com/Shreyansh3700/incremental-arr-warehouse",
    summary:
      "An incremental Python + DuckDB data warehouse that turns messy technology-news articles into clean, queryable ARR observations — built to handle duplicates, corrections, and late-arriving data without ever reprocessing from scratch.",
    highlights: [
      [
        { text: "Transformed " },
        { text: "750+ technology-news records", emphasis: true },
        { text: " into queryable ARR observations using a medallion (Bronze/Silver/Gold) architecture." },
      ],
      [
        { text: "Idempotent ingestion using deterministic business keys, content hashing, and watermarks — handled duplicate batches, corrections, and late-arriving records without reprocessing." },
      ],
      [
        { text: "Entity resolution across inconsistent company names using exact matching, aliases, and " },
        { text: "RapidFuzz", emphasis: true },
        { text: " fuzzy matching." },
      ],
      [
        { text: "Covered by " },
        { text: "37 automated pytest tests", emphasis: true },
        { text: " for incremental processing, data-quality edge cases, corrections, and watermark-based backfills." },
      ],
      [
        { text: "Added Sentence Transformers embeddings and DuckDB-based semantic/hybrid search for similarity retrieval and filtered article discovery." },
      ],
    ],
    tags: [
      "Python",
      "DuckDB",
      "Sentence Transformers",
      "RapidFuzz",
      "pytest",
      "Semantic Search",
    ],
  },
  {
    name: "Opinion Miner Pro",
    year: "2026",
    url: "https://github.com/Shreyansh3700/opinion-miner-pro",
    summary:
      "An aspect-based sentiment analysis engine that breaks customer reviews down by product aspect — not just overall positive or negative, but what specifically people liked or didn't.",
    highlights: [
      [
        { text: "Aspect extraction via " },
        { text: "spaCy dependency parsing", emphasis: true },
        { text: " to identify noun–adjective/verb relationships, paired with a Logistic Regression + TF-IDF classifier achieving " },
        { text: "F1 0.906", emphasis: true },
        { text: "." },
      ],
      [
        { text: "220+ calibrated sentiment keywords", emphasis: true },
        { text: " with polarity weights, plus configurable confidence thresholds for neutral classification." },
      ],
      [
        { text: "FastAPI backend with API-key authentication, MongoDB persistence, single and batch CSV processing with pagination, and Docker containerization." },
      ],
    ],
    tags: ["Python", "spaCy", "scikit-learn", "FastAPI", "MongoDB", "NLTK", "TF-IDF"],
  },
];

export const skills: SkillCategory[] = [
  { category: "Programming", items: ["Python", "SQL"] },
  {
    category: "Backend Engineering",
    items: [
      "FastAPI",
      "AsyncIO",
      "REST APIs",
      "JWT Authentication",
      "Pydantic",
      "Server-Sent Events (SSE)",
    ],
  },
  {
    category: "Data Engineering",
    items: [
      "Apache Spark (PySpark)",
      "Spark Streaming",
      "Apache Kafka",
      "Apache Airflow",
      "Databricks",
      "Delta Lake",
      "Apache Iceberg",
      "Project Nessie",
    ],
  },
  {
    category: "Databases & Search",
    items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Milvus"],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "GitHub Actions",
      "Git",
      "AWS",
      "Azure Blob Storage",
      "GCP",
    ],
  },
  {
    category: "AI & LLM Engineering",
    items: [
      "LangChain",
      "RAG",
      "OpenAI API",
      "Groq API",
      "Prompt Engineering",
      "Embedding Models",
      "Semantic Search",
      "Vector Databases",
    ],
  },
  {
    category: "Machine Learning & NLP",
    items: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "spaCy",
      "NLTK",
      "TF-IDF",
      "Sentiment Analysis",
    ],
  },
];

export const education: Education = {
  degree: "Bachelor of Engineering in Computer Science",
  school: "Chitkara University",
  location: "Rajpura",
  period: "2021 – 2025",
  gpa: "9.61 / 10",
};

export const contact: Contact = {
  email: "pandeyshreyansh46@gmail.com",
  linkedin: { label: "shreyans370", url: "https://linkedin.com/in/shreyans370" },
  github: { label: "Shreyansh3700", url: "https://github.com/Shreyansh3700" },
};
