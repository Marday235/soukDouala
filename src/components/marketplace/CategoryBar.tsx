import { CATEGORIES } from '../../types';

interface CategoryBarProps {
  selected: string;
  onChange: (cat: string) => void;
}

export function CategoryBar({ selected, onChange }: CategoryBarProps) {
  const all = [{ id: 'all', label: 'Tout', emoji: '🏠', color: '#1a56db' }, ...CATEGORIES];

  return (
    <div style={{
      overflowX: 'auto',
      padding: '12px 16px',
      display: 'flex',
      gap: 8,
      scrollbarWidth: 'none',
      WebkitOverflowScrolling: 'touch',
      background: 'var(--color-surface)',
      borderBottom: '1px solid var(--color-border)',
    }}>
      {all.map((cat) => {
        const active = selected === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            style={{
              flexShrink: 0,
              background: active ? cat.color : 'var(--color-surface-3)',
              color: active ? 'white' : 'var(--color-text-2)',
              border: `1.5px solid ${active ? cat.color : 'transparent'}`,
              borderRadius: 999,
              padding: '6px 14px',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              transition: 'all 0.15s ease',
              whiteSpace: 'nowrap',
            }}
          >
            <span>{cat.emoji}</span>
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}
