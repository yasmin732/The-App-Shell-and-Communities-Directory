import { Link } from 'react-router-dom';

export interface CommunitySummary {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  createdAt?: string;
}

export function CommunityCard({ community }: { community: CommunitySummary }) {
  return (
    <article className="community-card">
      <div>
        <h2 className="community-card__title">
          <Link to={`/communities/${encodeURIComponent(community.id)}`}>{community.name}</Link>
        </h2>
        {community.slug && <p className="community-card__slug">/{community.slug}</p>}
        <p className="community-card__description">
          {community.description || 'No description has been added yet.'}
        </p>
      </div>
      <Link className="text-link" to={`/communities/${encodeURIComponent(community.id)}`}>
        View community →
      </Link>
    </article>
  );
}
