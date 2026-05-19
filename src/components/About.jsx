import './About.css'

const stats = [
  { value: '8.3', label: 'M.Tech CGPA' },
  { value: '4+', label: 'Projects Built' },
  { value: '3', label: 'Certifications' },
  { value: '1+', label: 'Years Experience' },
]

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About <span className="nfx-red">Me</span></h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm an AI/ML engineer and M.Tech student in Computer Science (Data Science) at
              MIT Manipal, with a B.Tech background in CS from Cambridge Institute of Technology, Bengaluru.
            </p>
            <p>
              My work sits at the intersection of intelligent systems and production engineering —
              I build pipelines that combine LLMs, vector search, and backend infrastructure to
              solve real problems. I care about systems that actually ship, not just prototype.
            </p>
            <p>
              Outside code: I play chess seriously, follow football passionately, and never miss
              a cricket match worth watching.
            </p>
          </div>
          <div className="about-stats">
            {stats.map(s => (
              <div key={s.label} className="stat-card">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
