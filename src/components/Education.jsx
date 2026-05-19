import './Education.css'

const education = [
  {
    degree: 'M.Tech — Computer Science & Engineering (Data Science)',
    institution: 'Manipal Institute of Technology, Manipal',
    period: '2025 – Present (Expected 2027)',
    cgpa: '8.3 / 10',
    current: true,
  },
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Cambridge Institute of Technology (VTU), Bengaluru',
    period: '2018 – 2022',
    cgpa: '7.43 / 10',
    current: false,
  },
]

export default function Education() {
  return (
    <section id="education" className="education section">
      <div className="container">
        <h2 className="section-title">Edu<span className="nfx-red">cation</span></h2>
        <div className="edu-grid">
          {education.map(e => (
            <div key={e.degree} className={`edu-card ${e.current ? 'current' : ''}`}>
              {e.current && <span className="current-badge">Currently Enrolled</span>}
              <h3 className="edu-degree">{e.degree}</h3>
              <p className="edu-inst">{e.institution}</p>
              <div className="edu-meta">
                <span className="edu-period">{e.period}</span>
                <span className="edu-cgpa">CGPA: <strong>{e.cgpa}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
