import { Home, Search, Heart, User, Tag } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { path: '/', icon: Home, label: 'Accueil' },
  { path: '/explorer', icon: Search, label: 'Explorer' },
  { path: '/favoris', icon: Heart, label: 'Favoris' },
  { path: '/mes-annonces', icon: Tag, label: 'Mes annonces' },
  { path: '/profil', icon: User, label: 'Profil' },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="nav-bottom">
      {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
        const active = location.pathname === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`nav-bottom-item ${active ? 'active' : ''}`}
          >
            <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
