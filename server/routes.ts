import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.phases.list.path, async (req, res) => {
    const phases = await storage.getPhases();
    res.json(phases);
  });

  app.get(api.stages.list.path, async (req, res) => {
    const stages = await storage.getStages();
    res.json(stages);
  });

  app.get(api.roles.list.path, async (req, res) => {
    const roles = await storage.getRoles();
    res.json(roles);
  });

  // Seed data if empty
  seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingPhases = await storage.getPhases();
  if (existingPhases.length === 0) {
    console.log("Seeding database...");
    
    // Create Phases
    const shape = await storage.createPhase({
      name: "Shape",
      description: "Idea into a viable, prioritised proposition",
      timing: "30 mins → days",
      order: 1
    });

    const build = await storage.createPhase({
      name: "Build",
      description: "Disciplined sprints with full design up-front",
      timing: "Weeks",
      order: 2
    });

    const ship = await storage.createPhase({
      name: "Ship & Prove",
      description: "Value back to the business",
      timing: "Hours → ongoing",
      order: 3
    });

    // Create Stages for Shape
    await storage.createStage({
      phaseId: shape.id,
      name: "Discovery",
      description: "Initial scoping and research",
      order: 1,
      raciData: {
        "Product Owner": "A",
        "Lead Engineer": "C",
        "Designer": "C"
      }
    });
    
    await storage.createStage({
      phaseId: shape.id,
      name: "Definition & Design",
      description: "Detailed specs and UI/UX",
      order: 2,
      raciData: {
        "Product Owner": "C",
        "Lead Engineer": "C",
        "Designer": "R"
      }
    });

    await storage.createStage({
      phaseId: shape.id,
      name: "Architecture",
      description: "Technical planning",
      order: 3,
      raciData: {
        "Product Owner": "I",
        "Lead Engineer": "R",
        "Designer": "I"
      }
    });

    // Create Stages for Build
    await storage.createStage({
      phaseId: build.id,
      name: "Sprint 0",
      description: "Setup and preparation",
      order: 4,
      raciData: {}
    });

    await storage.createStage({
      phaseId: build.id,
      name: "Build Sprints",
      description: "Core development",
      order: 5,
      raciData: {}
    });

    await storage.createStage({
      phaseId: build.id,
      name: "Quality Assurance",
      description: "Testing and validation",
      order: 6,
      raciData: {}
    });

    // Create Stages for Ship
    await storage.createStage({
      phaseId: ship.id,
      name: "Deployment",
      description: "Release to production",
      order: 7,
      raciData: {}
    });

    await storage.createStage({
      phaseId: ship.id,
      name: "Post-Launch",
      description: "Monitoring and support",
      order: 8,
      raciData: {}
    });

    await storage.createStage({
      phaseId: ship.id,
      name: "Maintenance",
      description: "Ongoing updates",
      order: 9,
      raciData: {}
    });

    // Create Roles
    await storage.createRole({
      name: "Product Owner",
      description: "Responsible for product vision and backlog",
      responsibilities: "Prioritization, stakeholder management"
    });
    
    await storage.createRole({
      name: "Lead Engineer",
      description: "Technical leadership and architecture",
      responsibilities: "Code quality, technical design"
    });

    await storage.createRole({
      name: "Designer",
      description: "UI/UX design and user research",
      responsibilities: "Mockups, prototypes, user testing"
    });

    console.log("Database seeded successfully.");
  }
}
