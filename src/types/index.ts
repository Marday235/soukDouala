export type Category =
  | 'livres'
  | 'vetements'
  | 'nourriture'
  | 'services'
  | 'electronique'
  | 'logement'
  | 'autre';

export type ListingStatus = 'active' | 'sold' | 'reserved';

export interface User {
  _id: string;
  name: string;
  phone: string; // WhatsApp number
  avatar?: string;
  university?: string;
  location: string; // Quartier Douala
  bio?: string;
  createdAt: number;
  verified: boolean;
}

export interface Listing {
  _id: string;
  title: string;
  description: string;
  price: number;
  currency: 'XAF' | 'EUR';
  category: Category;
  images: string[];
  sellerId: string;
  seller?: User;
  location: string;
  status: ListingStatus;
  views: number;
  favorites: number;
  createdAt: number;
  updatedAt: number;
  tags?: string[];
  condition?: 'neuf' | 'bon_etat' | 'usage' | 'mauvais_etat';
}

export interface CategoryConfig {
  id: Category;
  label: string;
  emoji: string;
  color: string;
}

export const CATEGORIES: CategoryConfig[] = [
  { id: 'livres', label: 'Livres & Cours', emoji: '📚', color: '#3b82f6' },
  { id: 'vetements', label: 'Vêtements', emoji: '👗', color: '#8b5cf6' },
  { id: 'nourriture', label: 'Nourriture', emoji: '🍲', color: '#f59e0b' },
  { id: 'services', label: 'Services', emoji: '🛠️', color: '#10b981' },
  { id: 'electronique', label: 'Électronique', emoji: '📱', color: '#06b6d4' },
  { id: 'logement', label: 'Logement', emoji: '🏠', color: '#f97316' },
  { id: 'autre', label: 'Autre', emoji: '🎒', color: '#6b7280' },
];

export const DOUALA_QUARTIERS = [
  'Akwa', 'Bonanjo', 'Bali', 'Bonapriso', 'Deido',
  'Logbaba', 'Makepe', 'Ndogbong', 'Bepanda', 'Ndokoti',
  'Koumassi', 'Bonabéri', 'Kotto', 'Pk8', 'Pk10', 'Pk14',
  'Autre quartier'
];

export const CONDITIONS = [
  { id: 'neuf', label: 'Neuf', color: '#10b981' },
  { id: 'bon_etat', label: 'Bon état', color: '#3b82f6' },
  { id: 'usage', label: 'Usagé', color: '#f59e0b' },
  { id: 'mauvais_etat', label: 'Mauvais état', color: '#ef4444' },
];

export function formatPrice(price: number, currency: 'XAF' | 'EUR' = 'XAF'): string {
  if (currency === 'XAF') {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
  }
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
}

export function getWhatsAppUrl(phone: string, listingTitle: string): string {
  const message = encodeURIComponent(
    `Bonjour ! Je suis intéressé(e) par votre annonce sur SoukTchad : "${listingTitle}". Est-il encore disponible ?`
  );
  const cleaned = phone.replace(/\D/g, '');
  const withCode = cleaned.startsWith('237') ? cleaned : `237${cleaned}`;
  return `https://wa.me/${withCode}?text=${message}`;
}

export function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'À l\'instant';
  if (minutes < 60) return `Il y a ${minutes} min`;
  if (hours < 24) return `Il y a ${hours}h`;
  if (days < 7) return `Il y a ${days}j`;
  return new Date(timestamp).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
}
