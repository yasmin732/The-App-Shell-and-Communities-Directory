import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

type Community = {
  id?: string; _id?: string; name: string; slug?: string;
  description?: string; createdAt?: string;
};

export function CommunityPage() {
  const { id } = useParams<{ id: string }>();
  const [community, setCommunity] = useState<Community | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) { setError('Community ID is missing.'); setLoading(false); return; }
    const controller = new AbortController();
    async function load() {
      try {
        setLoading(true); setError('');
        const response = await fetch(`/api/communities/${encodeURIComponent(id)}`, {
          signal: controller.signal, headers: { Accept: 'application/json' },
        });
        if (response.status === 404) { setCommunity(null); setError('not-found'); return; }
        if (!response.ok) throw new Error(`Could not load this community (HTTP ${response.status}).`);
        setCommunity(await response.json() as Community);
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Something went wrong.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [id]);

  if (loading) return <section className="page"><p className="status-message">Loading community…</p></section>;
  if (error === 'not-found' || (!community && !error)) return (
    <section className="page"><div className="empty-state">
      <p className="eyebrow">Community not found</p><h1>We couldn't find that community.</h1>
      <p>It may have been removed, or the link may be incorrect.</p>
      <Link className="button button--primary" to="/communities">Back to communities</Link>
    </div></section>
  );
  if (error) return <section className="page"><div className="error-panel" role="alert">{error}</div>
    <Link className="text-link" to="/communities">← Back to communities</Link></section>;
  if (!community) return null;

  return (
    <section className="page">
      <Link className="back-link" to="/communities">← All communities</Link>
      <article className="community-detail">
        <p className="eyebrow">Community</p><h1>{community.name}</h1>
        {community.slug && <p className="community-detail__slug">/{community.slug}</p>}
        <div className="community-detail__description">
          {community.description || 'This community has not added a description yet.'}
        </div>
        {community.createdAt && <p className="muted">Created {new Date(community.createdAt).toLocaleDateString()}</p>}
      </article>
    </section>
  );
}
