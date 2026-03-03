import { pgTable, text, serial, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const mockSessions = pgTable("mock_sessions", {
  id: serial("id").primaryKey(),
  scores: real("scores").array().notNull(),
  average: real("average").notNull(),
  message: text("message").notNull(),
});

export const insertMockSessionSchema = createInsertSchema(mockSessions).omit({ id: true });

export type MockSession = typeof mockSessions.$inferSelect;
export type InsertMockSession = z.infer<typeof insertMockSessionSchema>;

export type CreateMockSessionRequest = InsertMockSession;
export type MockSessionResponse = MockSession;
