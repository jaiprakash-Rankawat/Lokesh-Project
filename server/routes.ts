import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateIdeas, checkGrammar } from "./gemini";
import { insertPostSchema, type IdeaGenerationRequest, type GrammarCheckRequest } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // AI Idea Generation
  app.post("/api/generate-ideas", async (req, res) => {
    try {
      const { prompt } = req.body as IdeaGenerationRequest;
      
      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "Prompt is required" });
      }

      // Check if API key is configured
      if (!process.env.GOOGLE_API_KEY && !process.env.GEMINI_API_KEY) {
        return res.status(503).json({ 
          error: "Gemini API key not configured. Please add GOOGLE_API_KEY to Replit Secrets. Visit https://ai.google.dev to create an API key.",
          setupUrl: "https://ai.google.dev"
        });
      }

      const ideas = await generateIdeas(prompt);
      res.json({ ideas });
    } catch (error) {
      console.error("Generate ideas error:", error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Failed to generate ideas",
        hint: "Make sure your GOOGLE_API_KEY is set in Replit Secrets and has the correct permissions."
      });
    }
  });

  // Grammar Check
  app.post("/api/check-grammar", async (req, res) => {
    try {
      const { text } = req.body as GrammarCheckRequest;
      
      if (!text || typeof text !== "string") {
        return res.status(400).json({ error: "Text is required" });
      }

      // Check if API key is configured
      if (!process.env.GOOGLE_API_KEY && !process.env.GEMINI_API_KEY) {
        return res.status(503).json({ 
          error: "Gemini API key not configured. Please add GOOGLE_API_KEY to Replit Secrets. Visit https://ai.google.dev to create an API key.",
          setupUrl: "https://ai.google.dev"
        });
      }

      const result = await checkGrammar(text);
      res.json(result);
    } catch (error) {
      console.error("Grammar check error:", error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Failed to check grammar",
        hint: "Make sure your GOOGLE_API_KEY is set in Replit Secrets and has the correct permissions."
      });
    }
  });

  // Get all posts
  app.get("/api/posts", async (_req, res) => {
    try {
      const posts = await storage.getPosts();
      res.json(posts);
    } catch (error) {
      console.error("Get posts error:", error);
      res.status(500).json({ error: "Failed to fetch posts" });
    }
  });

  // Get single post
  app.get("/api/posts/:id", async (req, res) => {
    try {
      const post = await storage.getPost(req.params.id);
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }
      res.json(post);
    } catch (error) {
      console.error("Get post error:", error);
      res.status(500).json({ error: "Failed to fetch post" });
    }
  });

  // Create post
  app.post("/api/posts", async (req, res) => {
    try {
      const validatedData = insertPostSchema.parse(req.body);
      const post = await storage.createPost(validatedData);
      res.status(201).json(post);
    } catch (error) {
      console.error("Create post error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid post data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create post" });
    }
  });

  // Update post
  app.patch("/api/posts/:id", async (req, res) => {
    try {
      const validatedData = insertPostSchema.partial().parse(req.body);
      const post = await storage.updatePost(req.params.id, validatedData);
      
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }
      
      res.json(post);
    } catch (error) {
      console.error("Update post error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid post data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update post" });
    }
  });

  // Delete post
  app.delete("/api/posts/:id", async (req, res) => {
    try {
      const deleted = await storage.deletePost(req.params.id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Post not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      console.error("Delete post error:", error);
      res.status(500).json({ error: "Failed to delete post" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
