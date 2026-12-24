import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './core/layout/AppShell';
import { CommunitiesPage } from './core/pages/CommunitiesPage';
import { CommunityPage } from './core/pages/CommunityPage';
import { NotFoundPage } from './core/pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Navigate to="/communities" replace />} />
          <Route path="/communities" element={<CommunitiesPage />} />
          <Route path="/communities/:id" element={<CommunityPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
