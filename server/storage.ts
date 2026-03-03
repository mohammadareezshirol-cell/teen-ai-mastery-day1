import { db } from "./db";
import { mockSessions, type CreateMockSessionRequest, type MockSessionResponse } from "@shared/schema";

export interface IStorage {
  getMockSessions(): Promise<MockSessionResponse[]>;
  createMockSession(session: CreateMockSessionRequest): Promise<MockSessionResponse>;
}

export class DatabaseStorage implements IStorage {
  async getMockSessions(): Promise<MockSessionResponse[]> {
    return await db.select().from(mockSessions);
  }

  async createMockSession(session: CreateMockSessionRequest): Promise<MockSessionResponse> {
    const [newSession] = await db.insert(mockSessions).values(session).returning();
    return newSession;
  }
}

export const storage = new DatabaseStorage();
