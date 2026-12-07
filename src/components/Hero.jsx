import { profile } from '../data.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-text">
        {profile.available && (
          <p className="badge"><span className="dot" />Available for new projects</p>
        )}
        <p className="hello">Hi, I'm {profile.name}.</p>
        <h1>{profile.role}</h1>
        <p className="lead">{profile.tagline}</p>
        <div className="btn-row">
          <a href="#projects" className="btn btn-primary">View My Projects</a>
          <a href="#contact" className="btn btn-outline">Contact Me</a>
        </div>
      </div>
      <div className="hero-photo">
        {profile.photo ? <img src={profile.photo} alt={profile.name} /> : <span>[Your photo]</span>}
      </div>
    </section>
  )
}
