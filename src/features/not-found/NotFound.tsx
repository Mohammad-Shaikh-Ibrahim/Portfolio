import { Intro, PageTitle, RouteButton } from '../../shared/Pages'
export default function NotFound() {
  return <><PageTitle title="Page not found" description="This portfolio page could not be found." /><Intro label="404" title="Page not found.">Let’s get you back to the portfolio.</Intro><RouteButton to="/">Back to home</RouteButton></>
}
