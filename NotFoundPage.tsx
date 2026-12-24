import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="page not-found">
      <p className="eyebrow">404 · Page not found</p>
      <h1>This page doesn't exist.</h1>
      <p className="page-intro">The link may be incorrect, or the page may have moved.</p>
      <Link className="button button--primary" to="/communities">Go to communities</Link>
    </section>
  );
}
