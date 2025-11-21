import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const posts = pgTable("posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  caption: text("caption").notNull(),
  imageUrl: text("image_url"),
  scheduledDate: timestamp("scheduled_date"),
  status: text("status").notNull().default("draft"),
});

export const insertPostSchema = createInsertSchema(posts).omit({
  id: true,
});

export type InsertPost = z.infer<typeof insertPostSchema>;
export type Post = typeof posts.$inferSelect;

export interface IdeaGenerationRequest {
  prompt: string;
}

export interface IdeaGenerationResponse {
  ideas: string[];
}

export interface GrammarCheckRequest {
  text: string;
}

export interface GrammarCheckResponse {
  correctedText: string;
  suggestions: Array<{
    original: string;
    suggestion: string;
    explanation: string;
  }>;
}
