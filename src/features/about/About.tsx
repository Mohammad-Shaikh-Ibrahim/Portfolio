import { experience, profile, skillGroups } from '../../content/portfolio'
import { Intro, PageTitle, Tags } from '../../shared/Pages'

export default function About() {
  return <>
    <PageTitle title="About" description={profile.experience} />
    <Intro label="02 / Experience" title="About me">{profile.experience} My strongest area is frontend engineering, and I also build mobile features and integrate the APIs behind them.</Intro>
    <section className="content-grid" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Professional experience</h2>
      <ol className="timeline">{experience.map(job => <li key={job.company + job.role}>
        <p className="card-kicker">{job.period}</p><h3>{job.role}</h3><p className="company">{job.company}</p>
        <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
      </li>)}</ol>
    </section>
    <section className="content-grid" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Tools I work with</h2>
      <div className="skill-grid">{skillGroups.map(group => <article key={group.name}><h3>{group.name}</h3><Tags values={group.tools} /></article>)}</div>
    </section>
    <section className="content-grid" aria-labelledby="education-heading">
      <h2 id="education-heading">Education</h2>
      <div><h3>Computer Systems Engineering</h3><p className="secondary">Arab American University – Palestine · 2025</p></div>
    </section>
  </>
}
