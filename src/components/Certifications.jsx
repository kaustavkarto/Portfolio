import './Certifications.css'

const certs = [
  { title: 'Machine Learning', issuer: 'Andrew Ng — Coursera' },
  { title: 'IBM Data Analytics', issuer: 'IBM — Coursera' },
  { title: 'Hands-on Docker', issuer: 'Coursera' },
]

export default function Certifications() {
  return (
    <section id="certifications" className="certifications section">
      <div className="container">
        <h2 className="section-title">Certifi<span className="nfx-red">cations</span></h2>
        <div className="cert-grid">
          {certs.map(c => (
            <div key={c.title} className="cert-card">
              <div className="cert-icon-wrap">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E50914" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h3 className="cert-title">{c.title}</h3>
              <p className="cert-issuer">{c.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
