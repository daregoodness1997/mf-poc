import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const navItems = [
  { to: '/',              label: 'Home' },
  { to: '/dashboard',     label: 'Dashboard' },
  { to: '/sales',         label: 'Sales' },
  { to: '/components',    label: 'Components' },
  { to: '/charts',        label: 'Charts' },
  { to: '/vue-components',label: 'Vue Components' },
  { to: '/ng-components', label: 'Angular Components' },
];

export default function Sidebar() {
  return (
    <nav className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__logo"></span>
        <span className="sidebar__title">MF Template</span>
      </div>

      <ul className="sidebar__nav">
        {navItems.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                ['sidebar__link', isActive ? 'sidebar__link--active' : ''].join(' ')
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="sidebar__footer">
        <span className="sidebar__version">v1.0.0</span>
      </div>
    </nav>
  );
}
