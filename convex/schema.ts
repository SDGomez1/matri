import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  rsvps: defineTable({
    attendance: v.union(v.literal("yes"), v.literal("no")),
    name: v.string(),
    guests: v.number(),
    diet: v.string(),
    songs: v.array(v.string()),
    createdAt: v.number(),
  }).index("by_createdAt", ["createdAt"]),
});
