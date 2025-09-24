import {
  users,
  ideas,
  agentActivities,
  chatMessages,
  mvps,
  type User,
  type UpsertUser,
  type Idea,
  type InsertIdea,
  type AgentActivity,
  type ChatMessage,
  type InsertChatMessage,
  type MVP,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (required for auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Ideas
  createIdea(userId: string, idea: InsertIdea): Promise<Idea>;
  getIdeasByUser(userId: string): Promise<Idea[]>;
  updateIdeaStatus(ideaId: string, status: string): Promise<void>;
  
  // Agent activities
  createAgentActivity(activity: Omit<AgentActivity, 'id' | 'createdAt'>): Promise<AgentActivity>;
  getActivitiesByIdea(ideaId: string): Promise<AgentActivity[]>;
  getRecentActivities(limit?: number): Promise<AgentActivity[]>;
  updateAgentActivityStatus(activityId: string, status: string, result?: string): Promise<void>;
  
  // Chat messages
  createChatMessage(userId: string, message: InsertChatMessage): Promise<ChatMessage>;
  createAgentMessage(userId: string, agentType: string, message: string, thinking?: string): Promise<ChatMessage>;
  getChatMessagesByUser(userId: string, limit?: number): Promise<ChatMessage[]>;
  
  // MVPs
  createMVP(ideaId: string, code: string, preview?: string, techStack?: string): Promise<MVP>;
  getMVPByIdea(ideaId: string): Promise<MVP | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Ideas
  async createIdea(userId: string, idea: InsertIdea): Promise<Idea> {
    const [newIdea] = await db
      .insert(ideas)
      .values({ ...idea, userId })
      .returning();
    return newIdea;
  }

  async getIdeasByUser(userId: string): Promise<Idea[]> {
    return await db
      .select()
      .from(ideas)
      .where(eq(ideas.userId, userId))
      .orderBy(desc(ideas.createdAt));
  }

  async updateIdeaStatus(ideaId: string, status: string): Promise<void> {
    await db
      .update(ideas)
      .set({ status, updatedAt: new Date() })
      .where(eq(ideas.id, ideaId));
  }

  // Agent activities
  async createAgentActivity(activity: Omit<AgentActivity, 'id' | 'createdAt'>): Promise<AgentActivity> {
    const [newActivity] = await db
      .insert(agentActivities)
      .values(activity)
      .returning();
    return newActivity;
  }

  async getActivitiesByIdea(ideaId: string): Promise<AgentActivity[]> {
    return await db
      .select()
      .from(agentActivities)
      .where(eq(agentActivities.ideaId, ideaId))
      .orderBy(desc(agentActivities.createdAt));
  }

  async getRecentActivities(limit: number = 10): Promise<AgentActivity[]> {
    return await db
      .select()
      .from(agentActivities)
      .orderBy(desc(agentActivities.createdAt))
      .limit(limit);
  }

  async updateAgentActivityStatus(activityId: string, status: string, result?: string): Promise<void> {
    await db
      .update(agentActivities)
      .set({ status, result })
      .where(eq(agentActivities.id, activityId));
  }

  // Chat messages
  async createChatMessage(userId: string, message: InsertChatMessage): Promise<ChatMessage> {
    const [newMessage] = await db
      .insert(chatMessages)
      .values({ ...message, userId })
      .returning();
    return newMessage;
  }

  async createAgentMessage(userId: string, agentType: string, message: string, thinking?: string): Promise<ChatMessage> {
    const [newMessage] = await db
      .insert(chatMessages)
      .values({ userId, agentType, message, thinking })
      .returning();
    return newMessage;
  }

  async getChatMessagesByUser(userId: string, limit: number = 50): Promise<ChatMessage[]> {
    return await db
      .select()
      .from(chatMessages)
      .where(eq(chatMessages.userId, userId))
      .orderBy(desc(chatMessages.createdAt))
      .limit(limit);
  }

  // MVPs
  async createMVP(ideaId: string, code: string, preview?: string, techStack?: string): Promise<MVP> {
    const [newMVP] = await db
      .insert(mvps)
      .values({ ideaId, code, preview, techStack })
      .returning();
    return newMVP;
  }

  async getMVPByIdea(ideaId: string): Promise<MVP | undefined> {
    const [mvp] = await db
      .select()
      .from(mvps)
      .where(eq(mvps.ideaId, ideaId));
    return mvp;
  }
}

export const storage = new DatabaseStorage();
