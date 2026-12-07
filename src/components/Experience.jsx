import { background } from '../data.js'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <p className="eyebrow">Background</p>
      <h2>Experience &amp; Education</h2>
      <div className="grid-3 timeline-cols">
        {background.map((col, i) => (
          <div key={col.name}>
            <h3 className="col-title"><span className="num">0{i + 1}</span>{col.name}</h3>
            <ul className="timeline">
              {col.items.map((it) => (
                <li key={it.title}>
                  <p className="eyebrow small">{it.label}</p>
                  <h4>{it.title}</h4>
                  <p className="muted">{it.text}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
