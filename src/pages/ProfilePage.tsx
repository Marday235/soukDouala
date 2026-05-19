import { CheckCircle, MapPin, GraduationCap, Phone, LogOut, ChevronRight, Star, Package, Heart, Edit2 } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { BottomNav } from '../components/layout/BottomNav';
import { useApp } from '../hooks/useApp';
import { MOCK_LISTINGS } from '../lib/mockData';

export function ProfilePage() {
  const { currentUser, logout, favorites } = useApp();

  if (!currentUser) {
    return (
      <div style={{ background: 'var(--color-surface-2)', minHeight: '100vh', paddingBottom: 80 }}>
        <Header />
        <div style={{ textAlign: 'center', padding: '80px 32px' }}>
          <div style={{ fontSize: 56 }}>👤</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 8 }}>Non connecté</h2>
        </div>
        <BottomNav />
      </div>
    );
  }

  const myListings = MOCK_LISTINGS.filter(l => l.sellerId === currentUser._id);

  const stats = [
    { icon: Package, label: 'Annonces', value: myListings.length },
    { icon: Heart, label: 'Favoris', value: favorites.size },
    { icon: Star, label: 'Note', value: '4.8' },
  ];

  const menuItems = [
    { icon: '🛒', label: 'Mes achats', sub: 'Historique des commandes' },
    { icon: '📢', label: 'Mes annonces', sub: `${myListings.length} annonce(s)` },
    { icon: '🔔', label: 'Notifications', sub: '3 non lues' },
    { icon: '🔒', label: 'Confidentialité', sub: 'Gérer mes données' },
    { icon: '❓', label: 'Aide & Support', sub: 'FAQ et contact' },
    { icon: '⭐', label: 'Évaluer l\'app', sub: 'Donnez votre avis' },
  ];

  return (
    <div style={{ background: 'var(--color-surface-2)', minHeight: '100vh', paddingBottom: 80 }}>
      <Header />

      {/* Profile Hero */}
      <div style={{
        background: 'linear-gradient(160deg, var(--color-primary) 0%, #3b82f6 100%)',
        padding: '24px 20px 32px',
        textAlign: 'center',
      }}>
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: 12 }}>
          <img
            src={currentUser.avatar || `https://api.dicebear.com/9.x/avataaars/svg?seed=${currentUser.name}`}
            alt={currentUser.name}
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              border: '3px solid white',
              objectFit: 'cover',
            }}
          />
          <button style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            background: 'white',
            border: 'none',
            borderRadius: '50%',
            width: 26,
            height: 26,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}>
            <Edit2 size={12} color="var(--color-primary)" />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 4 }}>
          <h2 style={{ color: 'white', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, margin: 0 }}>
            {currentUser.name}
          </h2>
          {currentUser.verified && (
            <CheckCircle size={18} color="white" fill="rgba(255,255,255,0.3)" />
          )}
        </div>

        {currentUser.university && (
          <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, marginBottom: 4 }}>
            <GraduationCap size={13} />
            {currentUser.university}
          </div>
        )}

        <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, marginBottom: 4 }}>
          <MapPin size={13} />
          {currentUser.location}, Douala
        </div>

        <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
          <Phone size={13} />
          +237 {currentUser.phone}
        </div>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        background: 'white',
        borderBottom: '1px solid var(--color-border)',
      }}>
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} style={{ padding: '16px 8px', textAlign: 'center', borderRight: '1px solid var(--color-border)' }}>
            <Icon size={16} color="var(--color-primary)" style={{ display: 'block', margin: '0 auto 4px' }} />
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: 'var(--color-primary)' }}>
              {value}
            </div>
            <div style={{ fontSize: 11, color: 'var(--color-text-3)', fontWeight: 500 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Bio */}
      {currentUser.bio && (
        <div style={{ background: 'white', margin: '10px 0', padding: '16px 20px', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
          <p style={{ fontSize: 14, color: 'var(--color-text-2)', fontStyle: 'italic', lineHeight: 1.6, margin: 0 }}>
            "{currentUser.bio}"
          </p>
        </div>
      )}

      {/* Menu Items */}
      <div style={{ background: 'white', margin: '10px 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        {menuItems.map((item, i) => (
          <button
            key={item.label}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '14px 20px',
              background: 'none',
              border: 'none',
              borderBottom: i < menuItems.length - 1 ? '1px solid var(--color-border)' : 'none',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <span style={{ fontSize: 20, width: 28, textAlign: 'center' }}>{item.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--color-text)' }}>
                {item.label}
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-text-3)' }}>{item.sub}</div>
            </div>
            <ChevronRight size={16} color="var(--color-text-3)" />
          </button>
        ))}
      </div>

      {/* Logout */}
      <div style={{ padding: '0 16px 16px' }}>
        <button
          onClick={logout}
          style={{
            width: '100%',
            background: '#fef2f2',
            border: '1.5px solid #fecaca',
            borderRadius: 'var(--radius-sm)',
            padding: 14,
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: 15,
            color: '#ef4444',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <LogOut size={18} />
          Se déconnecter
        </button>

        <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--color-text-3)', marginTop: 16 }}>
          SoukTchad v1.0 · Fait avec ❤️ pour les étudiants tchadiens à Douala
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
