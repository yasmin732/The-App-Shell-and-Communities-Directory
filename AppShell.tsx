import { NavLink, Outlet } from 'react-router-dom';
import { enabledModules } from '../modules';

export function AppShell() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <NavLink className="brand" to="/communities" aria-label="Umoja home">
            <span className="brand__mark" aria-hidden="true">U</span>
            <span>Umoja</span>
          </NavLink>
          <nav className="primary-nav" aria-label="Main navigation">
            <NavLink to="/communities" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Communities
            </NavLink>
            {enabledModules.map((module) => (
              <NavLink key={module.id} to={module.path}
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
                {module.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="main-content"><Outlet /></main>
      <footer className="site-footer">
        <div className="site-footer__inner">
          <span>Umoja Community Platform</span>
          <span>Built for connection and collaboration</span>
        </div>
      </footer>
    </div>
  );
}
