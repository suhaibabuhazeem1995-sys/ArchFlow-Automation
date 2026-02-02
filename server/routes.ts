import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./replit_integrations/auth";
import { registerAuthRoutes } from "./replit_integrations/auth";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { generateConcept, generateSustainability, generatePrompts } from "./agents";
import { isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth Setup
  await setupAuth(app);
  registerAuthRoutes(app);

  // Projects API
  app.get(api.projects.list.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const projects = await storage.getProjects(userId);
    res.json(projects);
  });

  app.get(api.projects.get.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const project = await storage.getProject(Number(req.params.id));
    
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    
    if (project.userId !== userId) {
      return res.status(404).json({ message: "Project not found" }); // Hide unauthorized projects
    }
    
    res.json(project);
  });

  app.post(api.projects.create.path, isAuthenticated, async (req, res) => {
    try {
      const userId = (req.user as any).claims.sub;
      const input = api.projects.create.input.parse(req.body);
      const project = await storage.createProject({ ...input, userId });
      res.status(201).json(project);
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

  app.delete(api.projects.delete.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const project = await storage.getProject(Number(req.params.id));
    
    if (!project || project.userId !== userId) {
      return res.status(404).json({ message: "Project not found" });
    }
    
    await storage.deleteProject(Number(req.params.id));
    res.status(204).send();
  });

  // AI Generation Route
  app.post(api.projects.generate.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const projectId = Number(req.params.id);
    const project = await storage.getProject(projectId);

    if (!project || project.userId !== userId) {
      return res.status(404).json({ message: "Project not found" });
    }

    try {
      // Run Agent 1
      const conceptData = await generateConcept(project);
      
      // Run Agent 2 (uses output of Agent 1)
      const sustainabilityData = await generateSustainability(project, conceptData);
      
      // Run Agent 3 (uses outputs of 1 & 2)
      const promptsData = await generatePrompts(project, conceptData, sustainabilityData);

      // Update project with all AI results
      const updatedProject = await storage.updateProject(projectId, {
        conceptNarrative: conceptData.conceptNarrative,
        designPhilosophy: conceptData.designPhilosophy,
        spatialLayout: conceptData.spatialLayout,
        massingStrategy: conceptData.massingStrategy,
        sustainabilityResponse: sustainabilityData.sustainabilityResponse,
        imagePrompts: promptsData.imagePrompts,
      });

      res.json(updatedProject);
    } catch (error) {
      console.error("AI Generation Error:", error);
      res.status(500).json({ message: "Failed to generate AI content" });
    }
  });

  return httpServer;
}
