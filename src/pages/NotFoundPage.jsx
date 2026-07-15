import { Seo } from '../components/Seo.jsx'
import { Button } from '../components/Button.jsx'
import { seo } from '../data/content.js'

export function NotFoundPage() {
  return (
    <>
      <Seo title={seo.notFound.title} description={seo.notFound.description} />
      <div className="container not-found">
        <span className="motif-label">Error 404</span>
        <div className="not-found__code">404</div>
        <h1 style={{ fontSize: '1.75rem' }}>Page not found</h1>
        <p style={{ color: 'var(--steel)', maxWidth: '48ch' }}>
          The page you are looking for does not exist or has moved.
        </p>
        <Button as="link" to="/" variant="primary">
          Back to Home
        </Button>
      </div>
    </>
  )
}
