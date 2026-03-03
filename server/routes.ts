import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.mockSessions.list.path, async (req, res) => {
    const sessions = await storage.getMockSessions();
    res.json(sessions);
  });

  app.post(api.mockSessions.create.path, async (req, res) => {
    try {
      const input = api.mockSessions.create.input.parse(req.body);
      const session = await storage.createMockSession(input);
      res.status(201).json(session);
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
