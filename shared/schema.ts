export * from "./models/auth";
export * from "./models/chat";
import { pgTable, text, serial, timestamp, jsonb, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  description: text("description"),
  
  // Inputs
  buildingType: text("building_type").notNull(),
  location: text("location").notNull(),
  totalArea: text("total_area").notNull(),
  constraints: text("constraints"),
  inspiration: text("inspiration"),
  
  // AI Outputs
  conceptNarrative: text("concept_narrative"),
  designPhilosophy: text("design_philosophy"),
  spatialLayout: text("spatial_layout"),
  massingStrategy: text("massing_strategy"),
  sustainabilityResponse: text("sustainability_response"),
  imagePrompts: jsonb("image_prompts").$type<string[]>(),
  
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
  userId: true,
  conceptNarrative: true,
  designPhilosophy: true,
  spatialLayout: true,
  massingStrategy: true,
  sustainabilityResponse: true,
  imagePrompts: true,
});

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

// Types for AI Generation Request
export const generateConceptSchema = z.object({
  projectId: z.number(),
});
