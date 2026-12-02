import { ArrowIcon } from '../../shared/Icons'
import { Button } from '@mui/material'
import { profile } from '../../content/portfolio'
import { Intro, PageTitle } from '../../shared/Pages'

export default function Contact() {
  return <>
    <PageTitle title="Contact" description={'Contact ' + profile.name + ', software engineer based in ' + profile.location + '.'} />
    <Intro label="04 / Contact" title="Let’s talk.">For software roles or collaborations across web, mobile, and APIs, email is the best way to reach me.</Intro>
    <section className="contact-card" aria-labelledby="email-title">
      <div className="contact-detail">
        <svg className="contact-icon" aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
        <p className="eyebrow">{profile.location}</p>
        <h2 id="email-title">Email me</h2>
        <a className="email-link" href={'mailto:' + profile.email}>{profile.email}</a>
      </div>
      <div className="actions"><Button variant="contained" disableElevation href={'mailto:' + profile.email}>Write an email <ArrowIcon /></Button><Button variant="outlined" href={profile.github}>GitHub <ArrowIcon /></Button></div>
    </section>
  </>
}
