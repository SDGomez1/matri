import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const submit = mutation({
  args: {
    attendance: v.union(v.literal("yes"), v.literal("no")),
    name: v.string(),
    guests: v.number(),
    diet: v.string(),
    songs: v.array(v.string()),
  },
  returns: v.id("rsvps"),
  handler: async (ctx, args) => {
    return await ctx.db.insert("rsvps", {
      ...args,
      name: args.name.trim(),
      diet: args.diet.trim(),
      songs: args.songs.map((song) => song.trim()).filter(Boolean),
      createdAt: Date.now(),
    });
  },
});
