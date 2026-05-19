import { v } from 'convex/values';
import { query, mutation } from './_generated/server';

export const create = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    university: v.optional(v.string()),
    location: v.string(),
    bio: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('users')
      .withIndex('by_phone', (q) => q.eq('phone', args.phone))
      .first();

    if (existing) return existing._id;

    return ctx.db.insert('users', {
      ...args,
      verified: false,
    });
  },
});

export const getByPhone = query({
  args: { phone: v.string() },
  handler: async (ctx, args) => {
    return ctx.db
      .query('users')
      .withIndex('by_phone', (q) => q.eq('phone', args.phone))
      .first();
  },
});

export const getById = query({
  args: { id: v.id('users') },
  handler: async (ctx, args) => {
    return ctx.db.get(args.id);
  },
});

export const update = mutation({
  args: {
    id: v.id('users'),
    name: v.optional(v.string()),
    university: v.optional(v.string()),
    location: v.optional(v.string()),
    bio: v.optional(v.string()),
    avatar: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...rest } = args;
    const filtered = Object.fromEntries(
      Object.entries(rest).filter(([, v]) => v !== undefined)
    );
    return ctx.db.patch(id, filtered);
  },
});
