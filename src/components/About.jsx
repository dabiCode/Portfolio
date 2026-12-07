import { about, profile } from '../data.js'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about-photo">
        {profile.photo ? <img src={profile.photo} alt="" /> : <span>[Your photo]</span>}
      </div>
      <div className="about-text">
        <p className="eyebrow">About</p>
        <h2>A Little About Me</h2>
        <p className="lead">{about.text}</p>
        <div className="interests">
          <p className="eyebrow small">Interests</p>
          <p className="interest-list">{about.interests.join('  •  ')}</p>
        </div>
        <div className="about-cols">
          {about.cols.map((c, i) => (
            <div key={c.title}>
              <p className="num">0{i + 1}</p>
              <h3>{c.title}</h3>
              <p className="muted">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
