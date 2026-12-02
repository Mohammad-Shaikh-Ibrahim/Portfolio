import { projects, type Project } from '../../content/portfolio'
import { Intro, PageTitle, ProjectCard } from '../../shared/Pages'

export default function Projects() {
  const entries: readonly Project[] = projects
  return <>
    <PageTitle title="Projects" description="Selected mobile, web, and API work from Mohammad Shaikh Ibrahim." />
    <Intro label="03 / Selected work" title="Projects">Explore two browser-based apps and my university capstone, with source code for each project.</Intro>
    <div className="projects-grid">{entries.map((project, index) => <ProjectCard project={project} index={index + 1} key={project.id} />)}</div>
  </>
}
