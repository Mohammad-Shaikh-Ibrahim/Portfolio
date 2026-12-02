import { Component, StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return <main className="site-main"><h1>Something went wrong.</h1><p>Try refreshing the page.</p><a href={import.meta.env.BASE_URL}>Back to the portfolio</a></main>
  }
}

const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')

createRoot(root).render(<StrictMode><ErrorBoundary><App /></ErrorBoundary></StrictMode>)
