import './Projects.css'

const projects = [
  {
    title: 'Document Intelligence System',
    description:
      'End-to-end pipeline for natural language querying of legal contracts and policy documents with grounded, cited answers. Built-in anti-hallucination guardrails fall back to verbatim clause citations when confidence is low.',
    tags: ['FastAPI', 'FAISS', 'DistilBERT', 'RAG', 'T5/BART', 'Docker', 'SQLite'],
    highlights: ['Hierarchical chunking with clause-level metadata', 'Bi-encoder retrieval + cross-encoder reranking', 'Recall@K and MRR evaluation scripts'],
    link: 'https://github.com/kaustavkarto/Document_intelligence_system',
    featured: true,
  },
  {
    title: 'AI Resume Screening & Ranking System',
    description:
      'Automated pipeline that ranks candidates using semantic similarity between resumes and job descriptions. Handles bulk processing asynchronously via Redis queues with an interactive reviewer dashboard.',
    tags: ['FastAPI', 'Redis', 'NLP', 'Sentence Transformers', 'Streamlit', 'Cosine Similarity'],
    highlights: ['PDF parsing & NLP preprocessing', 'Async bulk processing via Redis', 'REST API + Streamlit dashboard'],
    link: 'https://github.com/kaustavkarto/Resume_Screener',
    featured: false,
  },
  {
    title: 'E-Commerce Order Analytics Platform',
    description:
      'Production-grade data engineering platform simulating analytics infrastructure of platforms like Swiggy and Zepto, with a scheduled ETL pipeline, Redis-cached APIs, and BI-ready Snowflake queries.',
    tags: ['FastAPI', 'MySQL', 'MongoDB', 'Snowflake', 'Redis', 'Docker', 'APScheduler'],
    highlights: ['Dual-DB: MySQL + MongoDB for different data types', 'Scheduled daily ETL into Snowflake', 'Compound indexes for optimized queries'],
    link: 'https://github.com/kaustavkarto/ecom-analytics',
    featured: false,
  },
  {
    title: 'Multimodal Product Price Prediction',
    description:
      'M.Tech research project building a multimodal regression pipeline combining product images and textual metadata (75,000+ samples) using parameter-efficient fine-tuning (PEFT) to reduce training cost.',
    tags: ['Python', 'PEFT', 'CNNs', 'Multimodal Learning', 'Feature Engineering', 'SMAPE'],
    highlights: ['Image–text fusion strategy', 'SMAPE: 47 achieved', 'Data augmentation & normalization'],
    link: null,
    featured: false,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Featured <span className="nfx-red">Projects</span></h2>
        <div className="projects-list">
          {projects.map(p => (
            <div key={p.title} className={`project-card ${p.featured ? 'featured' : ''}`}>
              {p.featured && <span className="featured-badge">Top Pick</span>}
              <div className="project-body">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <ul className="project-highlights">
                  {p.highlights.map(h => (
                    <li key={h}><span className="bullet" />  {h}</li>
                  ))}
                </ul>
                <div className="project-footer">
                  <div className="project-tags">
                    {p.tags.map(t => <span key={t} className="proj-tag">{t}</span>)}
                  </div>
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="github-link">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                      GitHub
                    </a>
                  ) : (
                    <span className="no-link">M.Tech Research</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
