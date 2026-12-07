import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Projects</p>
          <h2>Featured Projects</h2>
        </div>
        <p className="muted">{projects.length} selected projects</p>
      </div>
      <div className="grid-3">
        {projects.map((p) => (
          <article key={p.name} className="card project">
            <div className="project-img">
              {p.image ? <img src={p.image} alt={`${p.name} screenshot`} /> : <span>[Screenshot]</span>}
            </div>
            <h3>{p.name}</h3>
            <p className="muted">{p.desc}</p>
            <div className="tags">
              {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            <div className="project-links">
              <a href={p.demo} target="_blank" rel="noreferrer">Live Demo</a>
              <a href={p.code} target="_blank" rel="noreferrer" className="dark">View Code</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
