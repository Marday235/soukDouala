import { v } from 'convex/values';
import { query, mutation } from './_generated/server';

export const list = query({
  args: {
    category: v.optional(v.string()),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let listings;

    if (args.search) {
      listings = await ctx.db
        .query('listings')
        .withSearchIndex('search_listings', (q) =>
          q.search('title', args.search!)
        )
        .collect();
    } else if (args.category && args.category !== 'all') {
      listings = await ctx.db
        .query('listings')
        .withIndex('by_category', (q) => q.eq('category', args.category as 'livres' | 'vetements' | 'nourriture' | 'services' | 'electronique' | 'logement' | 'autre'))
        .collect();
    } else {
      listings = await ctx.db
        .query('listings')
        .withIndex('by_status', (q) => q.eq('status', 'active'))
        .order('desc')
        .collect();
    }

    const withSellers = await Promise.all(
      listings
        .filter((l) => l.status === 'active')
        .map(async (listing) => {
          const seller = await ctx.db.get(listing.sellerId);
          return { ...listing, seller };
        })
    );

    return withSellers;
  },
});

export const getById = query({
  args: { id: v.id('listings') },
  handler: async (ctx, args) => {
    const listing = await ctx.db.get(args.id);
    if (!listing) return null;
    const seller = await ctx.db.get(listing.sellerId);
    return { ...listing, seller };
  },
});

export const getBySeller = query({
  args: { sellerId: v.id('users') },
  handler: async (ctx, args) => {
    return ctx.db
      .query('listings')
      .withIndex('by_seller', (q) => q.eq('sellerId', args.sellerId))
      .collect();
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    price: v.number(),
    currency: v.union(v.literal('XAF'), v.literal('EUR')),
    category: v.union(
      v.literal('livres'), v.literal('vetements'), v.literal('nourriture'),
      v.literal('services'), v.literal('electronique'), v.literal('logement'), v.literal('autre')
    ),
    images: v.array(v.string()),
    sellerId: v.id('users'),
    location: v.string(),
    tags: v.optional(v.array(v.string())),
    condition: v.optional(v.union(
      v.literal('neuf'), v.literal('bon_etat'), v.literal('usage'), v.literal('mauvais_etat')
    )),
  },
  handler: async (ctx, args) => {
    return ctx.db.insert('listings', {
      ...args,
      status: 'active',
      views: 0,
      favorites: 0,
    });
  },
});

export const markAsSold = mutation({
  args: { id: v.id('listings') },
  handler: async (ctx, args) => {
    return ctx.db.patch(args.id, { status: 'sold' });
  },
});

export const incrementViews = mutation({
  args: { id: v.id('listings') },
  handler: async (ctx, args) => {
    const listing = await ctx.db.get(args.id);
    if (listing) {
      await ctx.db.patch(args.id, { views: listing.views + 1 });
    }
  },
});
