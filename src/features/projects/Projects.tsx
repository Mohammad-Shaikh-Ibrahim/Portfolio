import { projects, type Project } from '../../content/portfolio'
import { Intro, PageTitle, ProjectCard } from '../../shared/Pages'

export default function Projects() {
  const entries: readonly Project[] = projects
  return <>
    <PageTitle title="Projects" description="Selected mobile, web, and API work from Mohammad Shaikh Ibrahim." />
    <Intro label="03 / Selected work" title="Projects">A mix of professional work, a university prototype, and public code. The professional examples explain my contribution without sharing internal materials.</Intro>
    <div className="projects-grid">{entries.map((project, index) => <ProjectCard project={project} index={index + 1} key={project.id} />)}</div>
  </>
}
