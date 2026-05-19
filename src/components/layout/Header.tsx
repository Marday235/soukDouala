import { useState } from 'react';
import { Search, Bell, LogOut, User as UserIcon } from 'lucide-react';
import { useApp } from '../../hooks/useApp';

interface HeaderProps {
  onSearch?: (q: string) => void;
  searchValue?: string;
}

export function Header({ onSearch, searchValue = '' }: HeaderProps) {
  const { currentUser, logout } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifCount] = useState(3);

  return (
    <header
      style={{
        background: 'var(--color-primary)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        boxShadow: '0 2px 12px rgba(26,86,219,0.18)',
      }}
    >
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '10px 16px' }}>
        {/* Top Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          {/* Logo */}
          <div style={{ flex: '0 0 auto' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 22,
              color: 'white',
              letterSpacing: '-0.03em',
            }}>
              🛒 SoukTchad
            </span>
          </div>

          <div style={{ flex: 1 }} />

          {/* Notifications */}
          <button
            style={{
              position: 'relative',
              background: 'rgba(255,255,255,0.15)',
              border: 'none',
              borderRadius: '50%',
              width: 38,
              height: 38,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white',
            }}
          >
            <Bell size={18} />
            {notifCount > 0 && (
              <span style={{
                position: 'absolute',
                top: 4,
                right: 4,
                background: '#ef4444',
                color: 'white',
                borderRadius: '50%',
                width: 16,
                height: 16,
                fontSize: 10,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
              }}>
                {notifCount}
              </span>
            )}
          </button>

          {/* Avatar / Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: 'none',
              borderRadius: '50%',
              width: 38,
              height: 38,
              overflow: 'hidden',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            {currentUser?.avatar ? (
              <img src={currentUser.avatar} alt={currentUser.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <UserIcon size={20} color="white" />
            )}
          </button>
        </div>

        {/* Search Bar */}
        <div style={{ position: 'relative' }}>
          <Search
            size={16}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-text-3)',
            }}
          />
          <input
            type="text"
            placeholder="Rechercher livres, habits, nourriture..."
            value={searchValue}
            onChange={(e) => onSearch?.(e.target.value)}
            style={{
              width: '100%',
              background: 'white',
              border: 'none',
              borderRadius: '999px',
              padding: '9px 14px 9px 36px',
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              color: 'var(--color-text)',
              outline: 'none',
            }}
          />
        </div>
      </div>

      {/* Dropdown menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: 16,
          background: 'white',
          borderRadius: 'var(--radius-md)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          padding: 8,
          minWidth: 200,
          zIndex: 50,
        }}>
          {currentUser && (
            <div style={{ padding: '8px 12px 12px', borderBottom: '1px solid var(--color-border)', marginBottom: 4 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14 }}>{currentUser.name}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-3)' }}>{currentUser.university}</div>
            </div>
          )}
          <button
            onClick={() => { logout(); setMenuOpen(false); }}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 12px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              borderRadius: 8,
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              color: '#ef4444',
            }}
          >
            <LogOut size={16} />
            Se déconnecter
          </button>
        </div>
      )}
    </header>
  );
}
