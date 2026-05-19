# 🛒 SoukTchad — Marketplace Étudiant Tchadien à Douala

Un marketplace mobile-first inspiré de Facebook Marketplace, conçu spécifiquement pour les étudiants tchadiens à Douala, Cameroun.

## 🚀 Stack Technique

- **React 19** + **Vite** + **TypeScript**
- **Tailwind CSS v4** (tokens CSS natifs via `@theme`)
- **shadcn/ui** (composants Radix UI)
- **Convex** (backend base de données temps réel)
- **React Router DOM v7**

## 📦 Installation

### 1. Cloner et installer les dépendances

```bash
cd souktchad
npm install
```

### 2. Configurer Convex

```bash
# Installer Convex CLI globalement
npm install -g convex

# Créer un compte sur https://convex.dev
# Puis initialiser le projet
npx convex dev
```

Convex va te demander de te connecter et créer un projet. Il va générer automatiquement le fichier `convex/_generated/`.

### 3. Lancer le projet

```bash
# Terminal 1 — Convex backend
npx convex dev

# Terminal 2 — Vite frontend
npm run dev
```

Ouvre http://localhost:5173

---

## 🏗️ Architecture du projet

```
souktchad/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx         # Header sticky avec recherche
│   │   │   └── BottomNav.tsx      # Navigation mobile bottom
│   │   └── marketplace/
│   │       ├── ListingCard.tsx    # Carte annonce (grille 2 colonnes)
│   │       ├── ListingDetail.tsx  # Page détail + bouton WhatsApp
│   │       ├── CategoryBar.tsx    # Filtre horizontal par catégorie
│   │       └── CreateListing.tsx  # Formulaire création en 3 étapes
│   ├── pages/
│   │   ├── HomePage.tsx           # Accueil + feed
│   │   ├── ExplorerPage.tsx       # Recherche avancée + filtres
│   │   ├── FavoritesPage.tsx      # Annonces sauvegardées
│   │   ├── MyListingsPage.tsx     # Mes annonces
│   │   └── ProfilePage.tsx        # Profil utilisateur
│   ├── hooks/
│   │   └── useApp.tsx             # Context global (user, favoris)
│   ├── types/
│   │   └── index.ts               # Types + utilitaires (formatPrice, etc.)
│   ├── lib/
│   │   ├── mockData.ts            # Données de démo
│   │   └── utils.ts               # cn() helper
│   └── index.css                  # Tailwind v4 + design tokens
├── convex/
│   ├── schema.ts                  # Schéma base de données
│   ├── listings.ts                # Queries/mutations annonces
│   └── users.ts                   # Queries/mutations utilisateurs
```

---

## 💡 Fonctionnalités MVP

### ✅ Implémentées
- 🏠 **Feed principal** : grille 2 colonnes style Facebook Marketplace
- 🔍 **Recherche** : filtre en temps réel par titre
- 🏷️ **Catégories** : Livres, Vêtements, Nourriture, Services, Électronique, Logement
- 📱 **Page détail** : photos, description complète, profil vendeur
- 💬 **Bouton WhatsApp** : redirige vers le WhatsApp du vendeur avec message pré-rempli
- ❤️ **Favoris** : sauvegarde locale des annonces
- 📝 **Création annonce** : formulaire 3 étapes (titre/catégorie → prix/lieu → description/photos)
- 👤 **Profil** : stats, bio, paramètres
- 🔎 **Explorer** : recherche + filtres avancés (quartier, prix max, tri)
- 📍 **Localisation** : tous les quartiers de Douala

### 🔄 À connecter avec Convex
- Remplacer `MOCK_LISTINGS` par `useQuery(api.listings.list)`
- Remplacer `MOCK_USERS` par `useQuery(api.users.getById)`
- Connexion auth avec Convex Auth ou Clerk

---

## 🎨 Design System

### Couleurs
- **Primary** : `#1a56db` (bleu confiance)
- **WhatsApp** : `#25D366`
- **Accent** : `#f59e0b` (or)

### Fonts
- **Display** : Plus Jakarta Sans (titres, boutons)
- **Body** : DM Sans (texte courant)

### Composants CSS
```css
.card-listing    /* Carte avec hover lift */
.btn-primary     /* Bouton principal bleu */
.btn-whatsapp    /* Bouton vert WhatsApp */
.badge-category  /* Badge catégorie coloré */
.input-field     /* Champ de formulaire */
.fab             /* Floating Action Button */
.nav-bottom      /* Navigation bottom mobile */
```

---

## 📱 Intégration WhatsApp

Le système redirige automatiquement vers WhatsApp avec un message pré-rempli :

```typescript
function getWhatsAppUrl(phone: string, listingTitle: string): string {
  const message = `Bonjour ! Je suis intéressé(e) par votre annonce sur SoukTchad : "${listingTitle}". Est-il encore disponible ?`;
  return `https://wa.me/237${phone}?text=${encodeURIComponent(message)}`;
}
```

---

## 🗄️ Schéma Convex

### Collections
- **users** : profil, téléphone WhatsApp, université, quartier
- **listings** : annonces avec catégorie, prix, images, vendeur
- **favorites** : relation user ↔ listing

### Index
- `listings.by_category` — filtrage par catégorie
- `listings.by_seller` — mes annonces
- `listings.search_listings` — recherche full-text

---

## 🚀 Prochaines étapes

1. **Auth réelle** : OTP via SMS (Twilio) ou Google Auth
2. **Upload images** : Convex Storage pour les photos
3. **Notifications** : Convex subscriptions pour alertes
4. **Messagerie** : Chat interne (au lieu de juste WhatsApp)
5. **PWA** : `manifest.json` + Service Worker pour installation mobile
6. **Paiement** : Orange Money / MTN Mobile Money

---

Fait avec ❤️ pour les étudiants tchadiens à Douala 🇹🇩🇨🇲
# soukDouala_
# soukDouala
