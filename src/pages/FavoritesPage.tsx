import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { BottomNav } from '../components/layout/BottomNav';
import { ListingCard } from '../components/marketplace/ListingCard';
import { ListingDetail } from '../components/marketplace/ListingDetail';
import { MOCK_LISTINGS } from '../lib/mockData';
import type { Listing } from '../types';
import { useApp } from '../hooks/useApp';

export function FavoritesPage() {
  const { favorites } = useApp();
  const [selected, setSelected] = useState<Listing | null>(null);

  const favListings = MOCK_LISTINGS.filter(l => favorites.has(l._id));

  if (selected) {
    return <ListingDetail listing={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div style={{ background: 'var(--color-surface-2)', minHeight: '100vh', paddingBottom: 80 }}>
      <Header />

      <div style={{ padding: '16px 16px 4px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Heart size={18} fill="var(--color-primary)" color="var(--color-primary)" />
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, margin: 0 }}>
          Mes favoris
        </h1>
        <span style={{
          background: 'var(--color-primary)',
          color: 'white',
          borderRadius: '50%',
          width: 22,
          height: 22,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 12,
          fontWeight: 700,
          fontFamily: 'var(--font-display)',
        }}>
          {favListings.length}
        </span>
      </div>

      {favListings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 32px' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>💔</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 8 }}>
            Aucun favori encore
          </h2>
          <p style={{ color: 'var(--color-text-2)', lineHeight: 1.6 }}>
            Appuyez sur le ❤️ sur une annonce pour la sauvegarder ici.
          </p>
        </div>
      ) : (
        <div style={{ padding: '8px 12px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {favListings.map(l => (
            <ListingCard key={l._id} listing={l} onClick={() => setSelected(l)} compact />
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}
