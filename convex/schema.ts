import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  users: defineTable({
    name: v.string(),
    phone: v.string(),
    avatar: v.optional(v.string()),
    university: v.optional(v.string()),
    location: v.string(),
    bio: v.optional(v.string()),
    verified: v.boolean(),
  }).index('by_phone', ['phone']),

  listings: defineTable({
    title: v.string(),
    description: v.string(),
    price: v.number(),
    currency: v.union(v.literal('XAF'), v.literal('EUR')),
    category: v.union(
      v.literal('livres'),
      v.literal('vetements'),
      v.literal('nourriture'),
      v.literal('services'),
      v.literal('electronique'),
      v.literal('logement'),
      v.literal('autre')
    ),
    images: v.array(v.string()),
    sellerId: v.id('users'),
    location: v.string(),
    status: v.union(v.literal('active'), v.literal('sold'), v.literal('reserved')),
    views: v.number(),
    favorites: v.number(),
    tags: v.optional(v.array(v.string())),
    condition: v.optional(v.union(
      v.literal('neuf'),
      v.literal('bon_etat'),
      v.literal('usage'),
      v.literal('mauvais_etat')
    )),
  })
    .index('by_category', ['category'])
    .index('by_seller', ['sellerId'])
    .index('by_status', ['status'])
    .searchIndex('search_listings', {
      searchField: 'title',
      filterFields: ['category', 'status'],
    }),

  favorites: defineTable({
    userId: v.id('users'),
    listingId: v.id('listings'),
  })
    .index('by_user', ['userId'])
    .index('by_user_listing', ['userId', 'listingId']),
});
