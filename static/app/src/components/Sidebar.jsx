import { useLocation } from 'react-router';
import ForgeLink from './ForgeLink';

const navItems = [
  { to: '/overview', label: 'Overview' },
  { to: '/burndown', label: 'Burndown Chart' },
  { to: '/issues', label: 'Issues' },
];

export default function Sidebar() {
  const { pathname } = useLocation();

  const isActive = (path) => pathname === path || (path === '/overview' && pathname === '/');

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Sprint Dashboard</h2>
      <nav className="sidebar-nav">
        {navItems.map(({ to, label }) => (
          <ForgeLink
            key={to}
            to={to}
            className={`sidebar-link${isActive(to) ? ' sidebar-link--active' : ''}`}
          >
            {label}
          </ForgeLink>
        ))}
      </nav>
    </aside>
  );
}
