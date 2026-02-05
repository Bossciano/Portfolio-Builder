import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    await storage.createProject({
      title: "E-commerce Platform",
      description: "A full-stack e-commerce solution with secure payment integration and real-time inventory management.",
      imageUrl: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      projectUrl: "https://example.com",
      repoUrl: "https://github.com",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      isFeatured: true
    });
    
    await storage.createProject({
      title: "Task Management Dashboard",
      description: "Real-time collaboration tool for remote teams with drag-and-drop task organization.",
      imageUrl: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?w=800&q=80",
      projectUrl: "https://example.com",
      repoUrl: "https://github.com",
      tags: ["Vue.js", "Firebase", "Tailwind CSS"],
      isFeatured: true
    });
    
    await storage.createProject({
      title: "AI Image Generator",
      description: "Generate stunning artwork using stable diffusion models with a simple intuitive interface.",
      imageUrl: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=800&q=80",
      projectUrl: "https://example.com",
      repoUrl: "https://github.com",
      tags: ["Python", "FastAPI", "React", "AI"],
      isFeatured: false
    });
  }

  const existingSkills = await storage.getSkills();
  if (existingSkills.length === 0) {
    const skills = [
      { name: "React", category: "Frontend", proficiency: 90 },
      { name: "TypeScript", category: "Frontend", proficiency: 85 },
      { name: "Tailwind CSS", category: "Frontend", proficiency: 95 },
      { name: "Node.js", category: "Backend", proficiency: 80 },
      { name: "PostgreSQL", category: "Backend", proficiency: 75 },
      { name: "Python", category: "Backend", proficiency: 70 },
      { name: "Git", category: "Tools", proficiency: 90 },
      { name: "Docker", category: "Tools", proficiency: 65 },
    ];
    
    for (const skill of skills) {
      await storage.createSkill(skill);
    }
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed data on startup
  seedDatabase();

  app.get(api.projects.list.path, async (_req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  });

  app.get(api.skills.list.path, async (_req, res) => {
    const skills = await storage.getSkills();
    res.json(skills);
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
