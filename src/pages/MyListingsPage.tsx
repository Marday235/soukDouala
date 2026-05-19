import { useState } from 'react';
import { Plus, Tag } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { BottomNav } from '../components/layout/BottomNav';
import { ListingCard } from '../components/marketplace/ListingCard';
import { ListingDetail } from '../components/marketplace/ListingDetail';
import { CreateListing } from '../components/marketplace/CreateListing';
import { MOCK_LISTINGS } from '../lib/mockData';
import type { Listing } from '../types';
import { useApp } from '../hooks/useApp';

export function MyListingsPage() {
  const { currentUser } = useApp();
  const [selected, setSelected] = useState<Listing | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const myListings = MOCK_LISTINGS.filter(l => l.sellerId === currentUser?._id);

  if (showCreate) {
    return <CreateListing onBack={() => setShowCreate(false)} onSuccess={() => setShowCreate(false)} />;
  }

  if (selected) {
    return <ListingDetail listing={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div style={{ background: 'var(--color-surface-2)', minHeight: '100vh', paddingBottom: 80 }}>
      <Header />

      <div style={{ padding: '16px 16px 4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Tag size={18} color="var(--color-primary)" />
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, margin: 0 }}>
            Mes annonces
          </h1>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="btn-primary"
          style={{ fontSize: 13, padding: '8px 14px' }}
        >
          <Plus size={15} />
          Créer
        </button>
      </div>

      {myListings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 32px' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>📦</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 8 }}>
            Pas encore d'annonces
          </h2>
          <p style={{ color: 'var(--color-text-2)', marginBottom: 20, lineHeight: 1.6 }}>
            Publiez votre première annonce et commencez à vendre à vos camarades !
          </p>
          <button className="btn-primary" onClick={() => setShowCreate(true)} style={{ margin: '0 auto' }}>
            <Plus size={16} />
            Publier une annonce
          </button>
        </div>
      ) : (
        <div style={{ padding: '8px 12px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {myListings.map(l => (
            <ListingCard key={l._id} listing={l} onClick={() => setSelected(l)} compact />
          ))}
        </div>
      )}

      <button className="fab" onClick={() => setShowCreate(true)}>
        <Plus size={20} strokeWidth={2.5} />
        Vendre
      </button>

      <BottomNav />
    </div>
  );
}
