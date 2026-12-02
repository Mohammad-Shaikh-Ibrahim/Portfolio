import { ArrowIcon } from './Icons'
import { useEffect, type ReactNode } from 'react'
import { Button, Chip, Stack, type ButtonProps } from '@mui/material'
import { Link } from 'react-router-dom'
import { profile, type Project } from '../content/portfolio'

export function PageTitle({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = title + ' | ' + profile.name
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    const path = window.location.pathname.replace(/\/$/, '')
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', window.location.origin + path + '/')
  }, [title, description])
  return null
}

export function Intro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <header className="page-intro"><p className="eyebrow">{label}</p><h1>{title}</h1>{children && <p className="lead">{children}</p>}</header>
}

export function RouteButton({ to, children, variant = 'contained' }: Pick<ButtonProps, 'children' | 'variant'> & { to: string }) {
  return <Button component={Link} to={to} variant={variant} disableElevation>{children}</Button>
}

export function Tags({ values }: { values: readonly string[] }) {
  return <Stack direction="row" sx={{ gap: 0.7, flexWrap: "wrap" }}>{values.map(value => <Chip key={value} label={value} size="small" variant="outlined" />)}</Stack>
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <article className="project-card" aria-labelledby={project.id}>
    <div className="card-meta"><p className="card-kicker">{project.kind} <span aria-hidden="true">/</span> {project.area}</p><span className="project-number" aria-hidden="true">{String(index).padStart(2, '0')}</span></div>
    <h2 id={project.id}>{project.title}</h2>
    <p className="card-summary">{project.summary}</p>
    <p className="card-detail">{project.details}</p>
    <Tags values={project.stack} />
    {(project.code || project.demo) && <div className="card-actions">
      {project.code && <Button href={project.code} aria-label={'View code for ' + project.title} variant="outlined">View code</Button>}
      {project.demo && <Button href={project.demo} aria-label={'Live demo for ' + project.title} variant="text">Live demo <ArrowIcon /></Button>}
    </div>}
  </article>
}
