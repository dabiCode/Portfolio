import { skills } from '../data.js'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Skills</p>
          <h2>Skills &amp; Tech Stack</h2>
        </div>
        <p className="muted">{skills.length} categories</p>
      </div>
      <div className="grid-2">
        {skills.map((g, i) => (
          <div key={g.name} className="card skill-card">
            <div className="skill-head">
              <h3><span className="num">0{i + 1}</span>{g.name}</h3>
              <p className="muted">{g.note}</p>
            </div>
            <div className="chips">
              {g.items.map((s) => (
                <span key={s} className="chip"><span className="dot" />{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
