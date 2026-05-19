import { Heart, Eye, MapPin, MessageCircle } from 'lucide-react';
import type { Listing } from '../../types';
import { CATEGORIES, formatPrice, timeAgo, getWhatsAppUrl } from '../../types';
import { useApp } from '../../hooks/useApp';

interface ListingCardProps {
  listing: Listing;
  onClick: () => void;
  compact?: boolean;
}

export function ListingCard({ listing, onClick, compact = false }: ListingCardProps) {
  const { favorites, toggleFavorite } = useApp();
  const isFav = favorites.has(listing._id);
  const category = CATEGORIES.find(c => c.id === listing.category);

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(listing._id);
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (listing.seller) {
      window.open(getWhatsAppUrl(listing.seller.phone, listing.title), '_blank');
    }
  };

  return (
    <div className="card-listing" onClick={onClick}>
      {/* Image */}
      <div style={{ position: 'relative', paddingTop: '65%', background: 'var(--color-surface-3)', overflow: 'hidden' }}>
        {listing.images[0] ? (
          <img
            src={listing.images[0]}
            alt={listing.title}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            loading="lazy"
          />
        ) : (
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 40,
          }}>
            {category?.emoji}
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={handleFav}
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            background: isFav ? 'var(--color-primary)' : 'rgba(255,255,255,0.9)',
            border: 'none',
            borderRadius: '50%',
            width: 34,
            height: 34,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
          }}
        >
          <Heart
            size={16}
            fill={isFav ? 'white' : 'none'}
            stroke={isFav ? 'white' : '#475569'}
            strokeWidth={2}
          />
        </button>

        {/* Status badge */}
        {listing.status === 'sold' && (
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{
              background: '#ef4444',
              color: 'white',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 13,
              padding: '4px 12px',
              borderRadius: 4,
              transform: 'rotate(-15deg)',
            }}>
              VENDU
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: compact ? '10px' : '12px' }}>
        {/* Category */}
        <div style={{ marginBottom: 4 }}>
          <span className="badge-category" style={{ background: `${category?.color}15`, color: category?.color }}>
            {category?.emoji} {category?.label}
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontSize: compact ? 13 : 14,
          margin: '4px 0 6px',
          lineHeight: 1.3,
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          color: 'var(--color-text)',
        }}>
          {listing.title}
        </h3>

        {/* Price */}
        <div className="price-tag" style={{ fontSize: compact ? 15 : 17, marginBottom: 6 }}>
          {formatPrice(listing.price, listing.currency)}
        </div>

        {/* Location + Time */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 8 }}>
          <MapPin size={11} color="var(--color-text-3)" />
          <span style={{ fontSize: 11, color: 'var(--color-text-3)', fontWeight: 500 }}>
            {listing.location} · {timeAgo(listing.createdAt)}
          </span>
        </div>

        {/* Seller + WhatsApp */}
        {!compact && listing.seller && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <img
                src={listing.seller.avatar || `https://api.dicebear.com/9.x/avataaars/svg?seed=${listing.seller.name}`}
                alt={listing.seller.name}
                style={{ width: 24, height: 24, borderRadius: '50%', objectFit: 'cover' }}
              />
              <span style={{ fontSize: 12, color: 'var(--color-text-2)', fontWeight: 500 }}>
                {listing.seller.name.split(' ')[0]}
              </span>
            </div>

            <button
              onClick={handleWhatsApp}
              style={{
                background: 'var(--color-whatsapp)',
                border: 'none',
                borderRadius: 999,
                padding: '5px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                cursor: 'pointer',
                color: 'white',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: 11,
                transition: 'opacity 0.15s',
              }}
            >
              <MessageCircle size={12} />
              Contacter
            </button>
          </div>
        )}

        {/* Stats */}
        {compact && (
          <div style={{ display: 'flex', gap: 10 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: 'var(--color-text-3)' }}>
              <Eye size={11} /> {listing.views}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: 'var(--color-text-3)' }}>
              <Heart size={11} /> {listing.favorites}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
