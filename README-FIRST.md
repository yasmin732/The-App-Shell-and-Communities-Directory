# Umoja Web shell assignment pack

Copy this `src` folder into your existing `apps/web/src` folder (merge folders; do not delete unrelated files).

Assumptions: React + TypeScript + Vite, React Router v6/v7, API at `/api`.
Install router from `apps/web`: `npm install react-router-dom`.

API assumptions:
- `GET /api/communities` returns an array or `{ items: [...] }`.
- `GET /api/communities/:id` returns one community.
- Community fields: `id` or `_id`, `name`, optional `slug`, `description`, `createdAt`.

Run with `npm run dev`. If your API response differs, adjust the normalization in
`core/pages/CommunitiesPage.tsx` and `core/pages/CommunityPage.tsx`.

The module registry is intentionally empty. Future modules can be added to
`core/modules.tsx`; only entries with `enabled: true` appear in navigation.
