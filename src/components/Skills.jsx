import './Skills.css'

const categories = [
  {
    title: 'Languages',
    skills: ['Python', 'C++', 'SQL'],
  },
  {
    title: 'ML / AI',
    skills: ['Multimodal Learning', 'CNNs', 'Embeddings', 'Semantic Similarity', 'Feature Engineering', 'SMAPE / F1 / Accuracy'],
  },
  {
    title: 'Agentic AI & LLMs',
    skills: ['LangChain', 'LangGraph', 'RAG Pipelines', 'Prompt Engineering', 'CrewAI', 'LLMs'],
  },
  {
    title: 'Backend Engineering',
    skills: ['FastAPI', 'RESTful API', 'Async Processing', 'Redis Queues', 'Background Workers'],
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'MongoDB', 'Neo4j', 'Snowflake', 'SQLite', 'FAISS'],
  },
  {
    title: 'Tools & DevOps',
    skills: ['Docker', 'Git / GitHub', 'Linux', 'GitHub Actions', 'Postman', 'Pytest'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">Technical <span className="nfx-red">Skills</span></h2>
        <div className="skills-grid">
          {categories.map(cat => (
            <div key={cat.title} className="skill-card">
              <h3 className="skill-card-title">{cat.title}</h3>
              <div className="skill-tags">
                {cat.skills.map(s => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
