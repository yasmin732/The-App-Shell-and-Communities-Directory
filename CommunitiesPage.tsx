import { FormEvent, useEffect, useMemo, useState } from 'react';
import { CommunityCard, CommunitySummary } from '../components/CommunityCard';

type ApiCommunity = {
  id?: string; _id?: string; name?: string; slug?: string;
  description?: string; createdAt?: string;
};

function normalize(item: ApiCommunity): CommunitySummary | null {
  const id = item.id ?? item._id;
  if (!id || !item.name) return null;
  return { id: String(id), name: item.name, slug: item.slug,
    description: item.description, createdAt: item.createdAt };
}

export function CommunitiesPage() {
  const [communities, setCommunities] = useState<CommunitySummary[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        setLoading(true);
        const response = await fetch('/api/communities', {
          signal: controller.signal, headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error(`Could not load communities (HTTP ${response.status}).`);
        const payload: unknown = await response.json();
        const rows = Array.isArray(payload) ? payload :
          payload && typeof payload === 'object' && 'items' in payload &&
          Array.isArray((payload as { items: unknown }).items)
            ? (payload as { items: unknown[] }).items : [];
        setCommunities((rows as ApiCommunity[]).map(normalize)
          .filter((item): item is CommunitySummary => item !== null));
        setError('');
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Something went wrong.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return communities;
    return communities.filter((community) =>
      [community.name, community.slug, community.description]
        .filter(Boolean).some((value) => value!.toLowerCase().includes(term)));
  }, [communities, query]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(searchInput);
  }

  return (
    <section className="page">
      <div className="page-heading">
        <p className="eyebrow">Discover your people</p>
        <h1>Communities</h1>
        <p className="page-intro">Find a community, meet people with shared interests, and grow together.</p>
      </div>
      <form className="search-form" onSubmit={submit} role="search">
        <label className="sr-only" htmlFor="community-search">Search communities</label>
        <input id="community-search" type="search" value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          placeholder="Search by name, description, or slug" />
        <button className="button button--primary" type="submit">Search</button>
        {query && <button className="button button--quiet" type="button"
          onClick={() => { setSearchInput(''); setQuery(''); }}>Clear</button>}
      </form>
      <div className="results-heading">
        <h2>{query ? 'Search results' : 'All communities'}</h2>
        {!loading && !error && <span className="result-count">{filtered.length} {filtered.length === 1 ? 'community' : 'communities'}</span>}
      </div>
      {loading && <p className="status-message" role="status">Loading communities…</p>}
      {error && <div className="error-panel" role="alert">
        <p>{error}</p><p className="muted">Check that the backend is running and the API route is /api/communities.</p>
      </div>}
      {!loading && !error && filtered.length === 0 && <div className="empty-state">
        <h3>{query ? 'No matching communities' : 'No communities yet'}</h3>
        <p>{query ? 'Try a different search term.' : 'When communities are created, they will appear here.'}</p>
      </div>}
      {!loading && !error && filtered.length > 0 && <div className="community-grid">
        {filtered.map((community) => <CommunityCard key={community.id} community={community} />)}
      </div>}
    </section>
  );
}
