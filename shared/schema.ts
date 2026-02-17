import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const phases = pgTable("phases", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  timing: text("timing"),
  order: integer("order").notNull(),
});

export const stages = pgTable("stages", {
  id: serial("id").primaryKey(),
  phaseId: integer("phase_id").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  order: integer("order").notNull(),
  raciData: jsonb("raci_data").$type<Record<string, string>>(), // role -> R/A/C/I
});

export const roles = pgTable("roles", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  responsibilities: text("responsibilities"),
});

export const insertPhaseSchema = createInsertSchema(phases);
export const insertStageSchema = createInsertSchema(stages);
export const insertRoleSchema = createInsertSchema(roles);

export type Phase = typeof phases.$inferSelect;
export type Stage = typeof stages.$inferSelect;
export type Role = typeof roles.$inferSelect;
