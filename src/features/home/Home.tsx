import { ArrowIcon } from '../../shared/Icons'
import { Button } from '@mui/material'
import { Link } from 'react-router-dom'
import { profile } from '../../content/portfolio'
import { PageTitle, RouteButton } from '../../shared/Pages'

const channels = [
  ['01', 'Web', 'React · TypeScript', 'Responsive dashboards and product interfaces.'],
  ['02', 'Mobile', 'React Native', 'User-facing workflows, forms, and data integration.'],
  ['03', 'APIs', 'Python · PostgreSQL', 'The services and data behind the experience.'],
] as const

export default function Home() {
  return <>
    <PageTitle title="Software Engineer" description={profile.summary} />
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero-copy">
        <p className="eyebrow"><span className="signal" /> {profile.role} <span className="separator" /> {profile.location}</p>
        <h1 id="hero-name">Mohammad<br />Shaikh Ibrahim<span>.</span></h1>
        <p className="lead">{profile.summary}</p>
        <div className="actions">
          <RouteButton to="/projects">View my work <ArrowIcon /></RouteButton>
          <Button variant="outlined" href={import.meta.env.BASE_URL + 'Mohammad-Shaikh-Ibrahim-CV.pdf'}>Download CV <ArrowIcon down /></Button>
        </div>
      </div>
    </section>
    <section className="home-focus" aria-labelledby="current-focus">
      <div className="section-bar">
        <div><p className="eyebrow">01 / FOCUS</p><h2 id="current-focus">What I build</h2></div>
        <Link className="text-link" to="/about">See my experience <ArrowIcon /></Link>
      </div>
      <div className="focus-grid">{channels.map(([number, label, tools, description]) =>
        <article className="focus-card" key={label}><span className="card-kicker">{number} / {tools}</span><h3>{label}</h3><p>{description}</p></article>
      )}</div>
    </section>
  </>
}
