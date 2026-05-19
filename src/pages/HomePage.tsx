import { useState, useMemo } from 'react';
import { Plus, TrendingUp, Zap } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { BottomNav } from '../components/layout/BottomNav';
import { ListingCard } from '../components/marketplace/ListingCard';
import { CategoryBar } from '../components/marketplace/CategoryBar';
import { ListingDetail } from '../components/marketplace/ListingDetail';
import { CreateListing } from '../components/marketplace/CreateListing';
import { MOCK_LISTINGS } from '../lib/mockData';
import type { Listing } from '../types';
import { useApp } from '../hooks/useApp';

export function HomePage() {
  const { currentUser } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const filtered = useMemo(() => {
    return MOCK_LISTINGS.filter(l => {
      const matchCat = category === 'all' || l.category === category;
      const matchSearch = search === '' || l.title.toLowerCase().includes(search.toLowerCase()) || l.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, category]);

  if (showCreate) {
    return <CreateListing onBack={() => setShowCreate(false)} onSuccess={() => setShowCreate(false)} />;
  }

  if (selectedListing) {
    return <ListingDetail listing={selectedListing} onBack={() => setSelectedListing(null)} />;
  }

  return (
    <div style={{ background: 'var(--color-surface-2)', minHeight: '100vh', paddingBottom: 100 }}>
      <Header onSearch={setSearch} searchValue={search} />
      <CategoryBar selected={category} onChange={setCategory} />

      {/* Hero Banner */}
      {!search && category === 'all' && (
        <div style={{
          margin: '12px 16px',
          background: 'linear-gradient(135deg, var(--color-primary) 0%, #3b82f6 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '18px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute',
            right: -20,
            top: -20,
            width: 120,
            height: 120,
            background: 'rgba(255,255,255,0.06)',
            borderRadius: '50%',
          }} />
          <div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: 4 }}>
              👋 Bienvenue, {currentUser?.name?.split(' ')[0] || 'étudiant(e)'}
            </div>
            <h2 style={{ color: 'white', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, margin: '0 0 4px', lineHeight: 1.2 }}>
              Le marché des<br />étudiants tchadiens 🇹🇩
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12, margin: 0, lineHeight: 1.5 }}>
              Vends & achète à Douala
            </p>
          </div>
          <div style={{ fontSize: 52, flexShrink: 0 }}>🛍️</div>
        </div>
      )}

      {/* Stats bar */}
      {!search && category === 'all' && (
        <div style={{ display: 'flex', gap: 10, padding: '0 16px 4px', overflowX: 'auto' }}>
          {[
            { icon: '📦', label: `${MOCK_LISTINGS.length} annonces`, color: '#3b82f6' },
            { icon: '👥', label: '4 vendeurs actifs', color: '#10b981' },
            { icon: '📍', label: 'Toute Douala', color: '#f59e0b' },
          ].map(s => (
            <div
              key={s.label}
              style={{
                flexShrink: 0,
                background: 'white',
                borderRadius: 999,
                padding: '5px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 12,
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                color: s.color,
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {s.icon} {s.label}
            </div>
          ))}
        </div>
      )}

      {/* Results header */}
      <div style={{ padding: '12px 16px 4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {search ? <Zap size={15} color="var(--color-primary)" /> : <TrendingUp size={15} color="var(--color-primary)" />}
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>
            {search ? `Résultats pour "${search}"` : 'Annonces récentes'}
          </span>
        </div>
        <span style={{ fontSize: 12, color: 'var(--color-text-3)', fontWeight: 500 }}>
          {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
        </span>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 16px' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, marginBottom: 8 }}>
            Aucune annonce trouvée
          </h3>
          <p style={{ color: 'var(--color-text-2)', fontSize: 14 }}>
            Essayez avec d'autres mots-clés ou une autre catégorie
          </p>
        </div>
      ) : (
        <div style={{ padding: '0 12px' }}>
          {/* Featured 2-col grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
            {filtered.map(listing => (
              <ListingCard
                key={listing._id}
                listing={listing}
                onClick={() => setSelectedListing(listing)}
                compact
              />
            ))}
          </div>
        </div>
      )}

      {/* FAB */}
      <button
        className="fab"
        onClick={() => setShowCreate(true)}
      >
        <Plus size={20} strokeWidth={2.5} />
        Vendre
      </button>

      <BottomNav />
    </div>
  );
}
