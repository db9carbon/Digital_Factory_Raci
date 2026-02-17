import { db } from "./db";
import { phases, stages, roles, type Phase, type Stage, type Role } from "@shared/schema";
import { eq, asc } from "drizzle-orm";

export interface IStorage {
  getPhases(): Promise<Phase[]>;
  getStages(): Promise<Stage[]>;
  getRoles(): Promise<Role[]>;
  createPhase(phase: typeof phases.$inferInsert): Promise<Phase>;
  createStage(stage: typeof stages.$inferInsert): Promise<Stage>;
  createRole(role: typeof roles.$inferInsert): Promise<Role>;
}

export class DatabaseStorage implements IStorage {
  async getPhases(): Promise<Phase[]> {
    return await db.select().from(phases).orderBy(phases.order);
  }

  async getStages(): Promise<Stage[]> {
    return await db.select().from(stages).orderBy(stages.order);
  }

  async getRoles(): Promise<Role[]> {
    return await db.select().from(roles);
  }

  async createPhase(phase: typeof phases.$inferInsert): Promise<Phase> {
    const [newPhase] = await db.insert(phases).values(phase).returning();
    return newPhase;
  }

  async createStage(stage: typeof stages.$inferInsert): Promise<Stage> {
    const [newStage] = await db.insert(stages).values(stage).returning();
    return newStage;
  }

  async createRole(role: typeof roles.$inferInsert): Promise<Role> {
    const [newRole] = await db.insert(roles).values(role).returning();
    return newRole;
  }
}

export const storage = new DatabaseStorage();
