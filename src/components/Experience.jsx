import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="experience section">
      <div className="container">
        <h2 className="section-title">Work <span className="nfx-red">Experience</span></h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-card">
              <div className="tl-header">
                <div>
                  <h3 className="tl-role">Associate Software Engineer</h3>
                  <p className="tl-company">Sasken Technologies — Bengaluru</p>
                </div>
                <span className="tl-date">Aug 2022 – Jan 2023</span>
              </div>
              <ul className="tl-points">
                <li>Worked on Android modular architecture concepts and component-based software design.</li>
                <li>Debugged application workflows and assisted in resolving integration issues across modules.</li>
                <li>Collaborated with senior engineers during code reviews to improve software reliability.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
