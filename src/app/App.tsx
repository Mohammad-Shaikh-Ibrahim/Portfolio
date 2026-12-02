import { ArrowIcon } from '../shared/Icons'
import { Suspense, lazy, useEffect, useRef } from 'react'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { profile } from '../content/portfolio'
import Home from '../features/home/Home'
import './styles.css'

const About = lazy(() => import('../features/about/About'))
const Projects = lazy(() => import('../features/projects/Projects'))
const Contact = lazy(() => import('../features/contact/Contact'))
const NotFound = lazy(() => import('../features/not-found/NotFound'))
const links = [['01', 'Home', '/'], ['02', 'About', '/about'], ['03', 'Projects', '/projects'], ['04', 'Contact', '/contact']] as const

function Layout() {
  const { pathname } = useLocation()
  const lastPath = useRef(pathname)
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return <div className="shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" to="/" aria-label={profile.name + ' home'}><span className="wordmark-box" aria-hidden="true">MS<span>.</span></span><span className="wordmark-caption">PORTFOLIO<br /><strong>SHAIKH IBRAHIM</strong></span></Link>
        <nav aria-label="Primary navigation">
          {links.map(([index, label, to]) => <NavLink key={to} end={to === '/'} to={to}><span aria-hidden="true">{index}</span>{label}</NavLink>)}
        </nav>
      </div>
    </header>
    <main className="site-main" id="main-content" tabIndex={-1} ref={main}>
      <Suspense fallback={<p className="eyebrow" role="status">Loading page…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </main>
    <footer className="site-footer">
      <div><span className="footer-index" aria-hidden="true">MS<span>.</span></span><p><strong>{profile.name}</strong><br />{profile.location}</p></div>
      <div className="footer-links"><Link to="/contact">Contact</Link><a href={profile.github}>GitHub <ArrowIcon /></a></div>
    </footer>
  </div>
}

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#91b6ff', contrastText: '#071123' },
    background: { default: '#090b0f' },
  },
  typography: { fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif', button: { textTransform: 'none', fontWeight: 700 } },
  shape: { borderRadius: 6 },
  components: { MuiButton: { styleOverrides: { root: { minHeight: 44, paddingInline: 16 } } } },
})

export default function App() {
  return <ThemeProvider theme={theme}>
    <CssBaseline />
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <Layout />
    </BrowserRouter>
  </ThemeProvider>
}
