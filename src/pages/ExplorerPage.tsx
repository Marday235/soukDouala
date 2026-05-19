import { useState, useMemo } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { BottomNav } from '../components/layout/BottomNav';
import { CategoryBar } from '../components/marketplace/CategoryBar';
import { ListingCard } from '../components/marketplace/ListingCard';
import { ListingDetail } from '../components/marketplace/ListingDetail';
import { MOCK_LISTINGS } from '../lib/mockData';
import type { Listing } from '../types';
import { DOUALA_QUARTIERS } from '../types';

export function ExplorerPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState<Listing | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [quartier, setQuartier] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'price_asc' | 'price_desc' | 'popular'>('recent');

  const filtered = useMemo(() => {
    let list = MOCK_LISTINGS.filter(l => {
      const matchCat = category === 'all' || l.category === category;
      const matchSearch = !search || l.title.toLowerCase().includes(search.toLowerCase());
      const matchQuartier = !quartier || l.location === quartier;
      const matchPrice = !maxPrice || l.price <= parseInt(maxPrice);
      return matchCat && matchSearch && matchQuartier && matchPrice;
    });

    switch (sortBy) {
      case 'price_asc': return [...list].sort((a, b) => a.price - b.price);
      case 'price_desc': return [...list].sort((a, b) => b.price - a.price);
      case 'popular': return [...list].sort((a, b) => b.views - a.views);
      default: return [...list].sort((a, b) => b.createdAt - a.createdAt);
    }
  }, [search, category, quartier, maxPrice, sortBy]);

  const activeFilters = [quartier, maxPrice].filter(Boolean).length;

  if (selected) {
    return <ListingDetail listing={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div style={{ background: 'var(--color-surface-2)', minHeight: '100vh', paddingBottom: 80 }}>
      <Header onSearch={setSearch} searchValue={search} />
      <CategoryBar selected={category} onChange={setCategory} />

      {/* Filter toolbar */}
      <div style={{
        padding: '10px 16px',
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <button
          onClick={() => setShowFilters(!showFilters)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            background: activeFilters > 0 ? 'var(--color-primary)' : 'var(--color-surface-3)',
            color: activeFilters > 0 ? 'white' : 'var(--color-text)',
            border: 'none',
            borderRadius: 999,
            padding: '7px 14px',
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          <SlidersHorizontal size={14} />
          Filtres
          {activeFilters > 0 && (
            <span style={{
              background: 'rgba(255,255,255,0.3)',
              borderRadius: '50%',
              width: 18,
              height: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11,
              fontWeight: 700,
            }}>
              {activeFilters}
            </span>
          )}
        </button>

        {/* Sort */}
        {[
          { id: 'recent', label: '🕒 Récents' },
          { id: 'popular', label: '🔥 Populaires' },
          { id: 'price_asc', label: '💰 Moins cher' },
        ].map(s => (
          <button
            key={s.id}
            onClick={() => setSortBy(s.id as typeof sortBy)}
            style={{
              background: sortBy === s.id ? 'var(--color-primary-light)' : 'var(--color-surface-3)',
              color: sortBy === s.id ? 'var(--color-primary)' : 'var(--color-text-2)',
              border: 'none',
              borderRadius: 999,
              padding: '7px 12px',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: 12,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div style={{
          background: 'white',
          borderBottom: '1px solid var(--color-border)',
          padding: 16,
          display: 'flex',
          gap: 12,
        }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-display)', marginBottom: 6, color: 'var(--color-text-2)' }}>
              Quartier
            </label>
            <select
              className="input-field"
              value={quartier}
              onChange={e => setQuartier(e.target.value)}
              style={{ fontSize: 13 }}
            >
              <option value="">Tous</option>
              {DOUALA_QUARTIERS.map(q => <option key={q} value={q}>{q}</option>)}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-display)', marginBottom: 6, color: 'var(--color-text-2)' }}>
              Prix max (FCFA)
            </label>
            <input
              className="input-field"
              type="number"
              placeholder="Ex: 50000"
              value={maxPrice}
              onChange={e => setMaxPrice(e.target.value)}
              style={{ fontSize: 13 }}
            />
          </div>
          {activeFilters > 0 && (
            <button
              onClick={() => { setQuartier(''); setMaxPrice(''); }}
              style={{
                alignSelf: 'flex-end',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#ef4444',
                padding: '10px 8px',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 12,
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
              }}
            >
              <X size={14} />
              Effacer
            </button>
          )}
        </div>
      )}

      {/* Results */}
      <div style={{ padding: '8px 12px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {filtered.map(l => (
          <ListingCard key={l._id} listing={l} onClick={() => setSelected(l)} compact />
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px 16px' }}>
          <div style={{ fontSize: 48 }}>🔍</div>
          <p style={{ color: 'var(--color-text-2)', marginTop: 12 }}>Aucun résultat avec ces filtres</p>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
