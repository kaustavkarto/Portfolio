import photo from '../assets/photo.jpg'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-vignette" />
      <div className="hero-noise" />

      <div className="hero-inner">
        <div className="hero-text">
          <span className="hero-tag">NOW STREAMING</span>
          <h1 className="hero-name">Kaustav Roy</h1>
          <h2 className="hero-title">
            AI / ML Engineer &amp; <span className="red-text">Backend Builder</span>
          </h2>
          <p className="hero-bio">
            M.Tech student at MIT Manipal, building intelligent systems that actually
            work in production — from RAG pipelines to multimodal models. Off the
            screen, you'll find me playing chess, watching football, or following cricket.
          </p>
          <div className="hero-badges">
            {['LangChain', 'FastAPI', 'RAG', 'Docker', 'Python'].map(b => (
              <span key={b} className="badge">{b}</span>
            ))}
          </div>
          <div className="hero-cta">
            <a href="#projects" onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-primary">View Projects</a>
            <a href="#contact" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-ghost">Contact Me</a>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="photo-ring" />
          <img src={photo} alt="Kaustav Roy" className="hero-photo" />
        </div>
      </div>

      <div className="scroll-hint">
        <div className="scroll-dot" />
      </div>
    </section>
  )
}
