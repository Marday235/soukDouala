import { useState } from 'react';
import { ArrowLeft, Heart, Share2, MapPin, Eye, Clock, CheckCircle, Phone } from 'lucide-react';
import type { Listing } from '../../types';
import { CATEGORIES, CONDITIONS, formatPrice, timeAgo, getWhatsAppUrl } from '../../types';
import { useApp } from '../../hooks/useApp';

interface ListingDetailProps {
  listing: Listing;
  onBack: () => void;
}

export function ListingDetail({ listing, onBack }: ListingDetailProps) {
  const { favorites, toggleFavorite } = useApp();
  const isFav = favorites.has(listing._id);
  const [imgIndex, setImgIndex] = useState(0);
  const category = CATEGORIES.find(c => c.id === listing.category);
  const condition = CONDITIONS.find(c => c.id === listing.condition);

  const handleWhatsApp = () => {
    if (listing.seller) {
      window.open(getWhatsAppUrl(listing.seller.phone, listing.title), '_blank');
    }
  };

  const handleCall = () => {
    if (listing.seller) {
      window.location.href = `tel:+237${listing.seller.phone}`;
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: listing.title,
        text: `${listing.title} — ${formatPrice(listing.price, listing.currency)} sur SoukTchad`,
        url: window.location.href,
      });
    }
  };

  return (
    <div className="page-enter" style={{ background: 'var(--color-surface-2)', minHeight: '100vh', paddingBottom: 100 }}>
      {/* Sticky top bar */}
      <div style={{
        position: 'sticky',
        top: 0,
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        zIndex: 30,
      }}>
        <button
          onClick={onBack}
          style={{
            background: 'var(--color-surface-3)',
            border: 'none',
            borderRadius: '50%',
            width: 38,
            height: 38,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={18} />
        </button>
        <h1 style={{
          flex: 1,
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 16,
          margin: 0,
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
        }}>
          {listing.title}
        </h1>
        <button
          onClick={() => toggleFavorite(listing._id)}
          style={{
            background: isFav ? '#fef2f2' : 'var(--color-surface-3)',
            border: 'none',
            borderRadius: '50%',
            width: 38,
            height: 38,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Heart size={18} fill={isFav ? '#ef4444' : 'none'} stroke={isFav ? '#ef4444' : 'currentColor'} />
        </button>
        <button
          onClick={handleShare}
          style={{
            background: 'var(--color-surface-3)',
            border: 'none',
            borderRadius: '50%',
            width: 38,
            height: 38,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Share2 size={18} />
        </button>
      </div>

      {/* Images */}
      <div style={{ background: '#000', position: 'relative' }}>
        <img
          src={listing.images[imgIndex] || `https://via.placeholder.com/720x400?text=${encodeURIComponent(category?.emoji || '?')}`}
          alt={listing.title}
          style={{ width: '100%', maxHeight: 320, objectFit: 'contain' }}
        />
        {listing.images.length > 1 && (
          <div style={{
            position: 'absolute',
            bottom: 12,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 6,
          }}>
            {listing.images.map((_, i) => (
              <button
                key={i}
                onClick={() => setImgIndex(i)}
                style={{
                  width: i === imgIndex ? 20 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i === imgIndex ? 'white' : 'rgba(255,255,255,0.5)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'width 0.2s',
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Main Info Card */}
      <div style={{ background: 'var(--color-surface)', padding: 20, marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
          <span className="badge-category" style={{ background: `${category?.color}15`, color: category?.color }}>
            {category?.emoji} {category?.label}
          </span>
          {condition && (
            <span style={{
              fontSize: 11,
              fontWeight: 600,
              color: condition.color,
              background: `${condition.color}15`,
              padding: '3px 10px',
              borderRadius: 999,
              fontFamily: 'var(--font-display)',
            }}>
              {condition.label}
            </span>
          )}
        </div>

        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, margin: '8px 0' }}>
          {listing.title}
        </h2>

        <div className="price-tag" style={{ fontSize: 26, marginBottom: 12 }}>
          {formatPrice(listing.price, listing.currency)}
        </div>

        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--color-text-2)' }}>
            <MapPin size={13} />
            {listing.location}, Douala
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--color-text-2)' }}>
            <Clock size={13} />
            {timeAgo(listing.createdAt)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--color-text-2)' }}>
            <Eye size={13} />
            {listing.views} vues
          </div>
        </div>
      </div>

      {/* Description */}
      <div style={{ background: 'var(--color-surface)', padding: 20, marginBottom: 8 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, marginBottom: 10 }}>
          Description
        </h3>
        <p style={{ lineHeight: 1.7, color: 'var(--color-text-2)', fontSize: 14, whiteSpace: 'pre-line' }}>
          {listing.description}
        </p>
        {listing.tags && listing.tags.length > 0 && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
            {listing.tags.map(tag => (
              <span key={tag} style={{
                background: 'var(--color-surface-3)',
                color: 'var(--color-text-2)',
                fontSize: 12,
                padding: '3px 10px',
                borderRadius: 999,
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
              }}>
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Seller Card */}
      {listing.seller && (
        <div style={{ background: 'var(--color-surface)', padding: 20, marginBottom: 8 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, marginBottom: 14 }}>
            À propos du vendeur
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <img
              src={listing.seller.avatar || `https://api.dicebear.com/9.x/avataaars/svg?seed=${listing.seller.name}`}
              alt={listing.seller.name}
              style={{ width: 54, height: 54, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-primary)' }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>
                  {listing.seller.name}
                </span>
                {listing.seller.verified && (
                  <CheckCircle size={14} color="var(--color-primary)" fill="var(--color-primary)" style={{ color: 'white' }} />
                )}
              </div>
              {listing.seller.university && (
                <div style={{ fontSize: 12, color: 'var(--color-text-2)', marginBottom: 2 }}>
                  🎓 {listing.seller.university}
                </div>
              )}
              <div style={{ fontSize: 12, color: 'var(--color-text-3)' }}>
                📍 {listing.seller.location}
              </div>
            </div>
          </div>
          {listing.seller.bio && (
            <p style={{ marginTop: 12, fontSize: 13, color: 'var(--color-text-2)', fontStyle: 'italic', lineHeight: 1.6 }}>
              "{listing.seller.bio}"
            </p>
          )}
        </div>
      )}

      {/* CTA Fixed Bottom */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'var(--color-surface)',
        borderTop: '1px solid var(--color-border)',
        padding: '12px 16px',
        display: 'flex',
        gap: 10,
        zIndex: 40,
        paddingBottom: 'calc(12px + env(safe-area-inset-bottom))',
      }}>
        <button
          onClick={handleCall}
          style={{
            flex: '0 0 auto',
            background: 'var(--color-surface-3)',
            border: '1.5px solid var(--color-border)',
            borderRadius: 'var(--radius-sm)',
            width: 48,
            height: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Phone size={20} color="var(--color-text-2)" />
        </button>

        <button className="btn-whatsapp" onClick={handleWhatsApp}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          Contacter sur WhatsApp
        </button>
      </div>
    </div>
  );
}
