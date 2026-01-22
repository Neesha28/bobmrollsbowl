import { db } from "./db";
import {
  categories,
  menuItems,
  offers,
  messages,
  type InsertCategory,
  type InsertMenuItem,
  type InsertOffer,
  type InsertMessage,
  type Category,
  type MenuItem,
  type Offer
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getCategories(): Promise<Category[]>;
  getMenuItems(categoryId?: number, featured?: boolean): Promise<MenuItem[]>;
  getMenuItem(id: number): Promise<MenuItem | undefined>;
  getOffers(): Promise<Offer[]>;
  createMessage(message: InsertMessage): Promise<void>;
  
  // Seeding methods
  createCategory(category: InsertCategory): Promise<Category>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  createOffer(offer: InsertOffer): Promise<Offer>;
}

export class DatabaseStorage implements IStorage {
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async getMenuItems(categoryId?: number, featured?: boolean): Promise<MenuItem[]> {
    let query = db.select().from(menuItems);
    
    if (categoryId) {
      // @ts-ignore - drizzle type inference issue with dynamic queries sometimes, but valid SQL
      query = query.where(eq(menuItems.categoryId, categoryId));
    }
    
    if (featured) {
       // We'll treat 'isBestseller' as featured for now or just filter in memory if chaining is complex without 'and' import
       // Simple approach: get all and filter if needed, or refine query construction
    }

    const items = await query;
    
    // Filter in memory for simplicity with optional params if not using dynamic where builder
    return items.filter(item => {
      if (categoryId && item.categoryId !== categoryId) return false;
      if (featured && !item.isBestseller) return false;
      return true;
    });
  }

  async getMenuItem(id: number): Promise<MenuItem | undefined> {
    const [item] = await db.select().from(menuItems).where(eq(menuItems.id, id));
    return item;
  }

  async getOffers(): Promise<Offer[]> {
    return await db.select().from(offers).where(eq(offers.active, true));
  }

  async createMessage(message: InsertMessage): Promise<void> {
    await db.insert(messages).values(message);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db.insert(categories).values(category).returning();
    return newCategory;
  }

  async createMenuItem(item: InsertMenuItem): Promise<MenuItem> {
    const [newItem] = await db.insert(menuItems).values(item).returning();
    return newItem;
  }

  async createOffer(offer: InsertOffer): Promise<Offer> {
    const [newOffer] = await db.insert(offers).values(offer).returning();
    return newOffer;
  }
}

export const storage = new DatabaseStorage();
