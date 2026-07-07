const projects = [
  {
    number: "01",
    title: "Safe Model Deployment Gateway",
    description:
      "A FastAPI model-serving gateway with canary routing, shadow-mode evaluation, per-version metrics, fallback behavior, and rollback support.",
    tags: ["FastAPI", "Canary Routing", "Shadow Mode", "Testing", "CI"],
    repo: "https://github.com/SamhithaNagendla/safe-model-serving-platform",
  },
  {
    number: "02",
    title: "RAG Evaluation & Observability Harness",
    description:
      "A RAG evaluation framework comparing BM25, TF-IDF, and hybrid retrieval using recall@k, MRR, and LLM-as-judge style answer scoring.",
    tags: ["RAG", "BM25", "TF-IDF", "Hybrid Retrieval", "Evaluation"],
    repo: "https://github.com/SamhithaNagendla/rag-evaluation-observability",
  },
  {
    number: "03",
    title: "Real Estate Q&A Assistant",
    description:
      "A grounded real estate assistant that retrieves property context before answering, using local embeddings, vector search, and a Streamlit chat interface.",
    tags: ["RAG", "ChromaDB", "Embeddings", "Streamlit", "Prompting"],
    repo: "https://github.com/SamhithaNagendla/real-estate-qa-assistant",
  },
  {
    number: "04",
    title: "Real-Time Feature Store",
    description:
      "A dual-store feature platform using PostgreSQL for point-in-time training queries and Redis for low-latency online feature serving.",
    tags: ["Feature Store", "Kafka", "Redis", "PostgreSQL", "Docker"],
    repo: "https://github.com/SamhithaNagendla/real-time-feature-store",
  },
  {
    number: "05",
    title: "Streaming Fraud Detection Pipeline",
    description:
      "A streaming ML inference pipeline with Kafka, Spark Structured Streaming, model scoring, preprocessing consistency, and drift monitoring.",
    tags: ["Spark", "Kafka", "Fraud Detection", "Drift Monitoring", "ML"],
    repo: "https://github.com/SamhithaNagendla/streaming-inference-pipeline",
  },
  {
    number: "06",
    title: "CDC Lakehouse Data Platform",
    description:
      "A CDC pipeline that captures PostgreSQL row-level changes through Debezium and Redpanda, then writes bronze and silver lakehouse outputs with Spark and Delta Lake.",
    tags: ["CDC", "Debezium", "Redpanda", "Spark", "Delta Lake"],
    repo: "https://github.com/SamhithaNagendla/cdc-lakehouse-data-platform",
  },
];

const projectGrid = document.getElementById("projectGrid");

projectGrid.innerHTML = projects
  .map(
    (project) => `
      <article class="project-card">
        <p class="project-number">${project.number}</p>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tags">
          ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
        <div class="project-links">
          <a href="${project.repo}" target="_blank" rel="noopener">View GitHub Repo →</a>
        </div>
      </article>
    `
  )
  .join("");
