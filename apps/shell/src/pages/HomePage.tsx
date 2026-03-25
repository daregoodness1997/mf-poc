import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './HomePage.css';

type AppCard = { title: string; description: string; to: string; badge: string; color: string };

const apps: AppCard[] = [
  { title: 'Dashboard',          description: 'Analytics widgets built with Vue 3',           to: '/dashboard',      badge: 'Vue',     color: '#42b883' },
  { title: 'Sales',              description: 'Sales orders using shared React components',   to: '/sales',          badge: 'React',   color: '#0ea5e9' },
  { title: 'Components',         description: 'Shared React component library',               to: '/components',     badge: 'React',   color: '#61dafb' },
  { title: 'Charts',             description: 'Data visualisation powered by Angular',        to: '/charts',          badge: 'Angular', color: '#dd0031' },
  { title: 'Vue Components',     description: 'Native Vue 3 component library',              to: '/vue-components',  badge: 'Vue',     color: '#42b883' },
  { title: 'Angular Components', description: 'Native Angular standalone component library', to: '/ng-components',  badge: 'Angular', color: '#dd0031' },
];

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="home">
      <h1 className="home__heading">
        Hello, {user?.name} 👋
      </h1>
      <p className="home__sub">
        This shell orchestrates multiple micro-frontends via{' '}
        <strong>Module Federation</strong>.
      </p>

      <div className="home__grid">
        {apps.map((app) => (
          <Link key={app.to} to={app.to} className="home__card">
            <span className="home__badge" style={{ background: app.color }}>
              {app.badge}
            </span>
            <h2 className="home__card-title">{app.title}</h2>
            <p className="home__card-desc">{app.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
