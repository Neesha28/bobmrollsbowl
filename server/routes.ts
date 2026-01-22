import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.categories.list.path, async (_req, res) => {
    const categories = await storage.getCategories();
    res.json(categories);
  });

  app.get(api.menuItems.list.path, async (req, res) => {
    const { categoryId, featured } = req.query;
    const items = await storage.getMenuItems(
      categoryId ? Number(categoryId) : undefined,
      featured === 'true'
    );
    res.json(items);
  });

  app.get(api.menuItems.get.path, async (req, res) => {
    const item = await storage.getMenuItem(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  });

  app.get(api.offers.list.path, async (_req, res) => {
    const offers = await storage.getOffers();
    res.json(offers);
  });

  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      await storage.createMessage(input);
      res.status(201).json({ success: true });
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

  // Seed data if empty
  const categories = await storage.getCategories();
  if (categories.length === 0) {
    await seedDatabase();
  }

  return httpServer;
}

async function seedDatabase() {
  const rolls = await storage.createCategory({
    name: "Rolls",
    slug: "rolls",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=800",
  });

  const bowls = await storage.createCategory({
    name: "Bowls",
    slug: "bowls",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
  });

  const combos = await storage.createCategory({
    name: "Combos",
    slug: "combos",
    image: "https://images.unsplash.com/photo-1635526910429-0434828160d5?auto=format&fit=crop&q=80&w=800",
  });

  // Rolls
  await storage.createMenuItem({
    name: "Dynamite Bomb Roll",
    description: "Spicy tuna, cucumber, topped with avocado and our signature explosion sauce.",
    price: "12.99",
    categoryId: rolls.id,
    imageUrl: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&q=80&w=800",
    isBestseller: true,
    isVeg: false,
  });

  await storage.createMenuItem({
    name: "Veggie Crunch Roll",
    description: "Tempura asparagus, sweet potato, avocado, and teriyaki glaze.",
    price: "10.99",
    categoryId: rolls.id,
    imageUrl: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&q=80&w=800",
    isBestseller: false,
    isVeg: true,
  });
  
  await storage.createMenuItem({
    name: "Firecracker Salmon",
    description: "Seared salmon, jalapeño, cream cheese, deep fried with spicy mayo.",
    price: "14.99",
    categoryId: rolls.id,
    imageUrl: "https://images.unsplash.com/photo-1617196019286-dc35f5dc11d5?auto=format&fit=crop&q=80&w=800",
    isBestseller: true,
    isVeg: false,
  });

  // Bowls
  await storage.createMenuItem({
    name: "Poke Explosion Bowl",
    description: "Fresh tuna, salmon, seaweed salad, edamame, corn, and spicy ponzu sauce over rice.",
    price: "16.99",
    categoryId: bowls.id,
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800",
    isBestseller: true,
    isVeg: false,
  });

  await storage.createMenuItem({
    name: "Tofu Power Bowl",
    description: "Marinated tofu, avocado, cucumber, pickled radish, and sesame ginger dressing.",
    price: "13.99",
    categoryId: bowls.id,
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
    isBestseller: false,
    isVeg: true,
  });

  // Combos
  await storage.createMenuItem({
    name: "Bomb Squad Box",
    description: "Choice of 2 rolls, 4pcs nigiri, and edamame.",
    price: "24.99",
    categoryId: combos.id,
    imageUrl: "https://images.unsplash.com/photo-1607301405390-d831c242f59b?auto=format&fit=crop&q=80&w=800",
    isBestseller: true,
    isVeg: false,
  });

  // Offers
  await storage.createOffer({
    title: "Launch Special",
    description: "Get 20% off your first online order!",
    discountCode: "BOMB20",
    active: true,
  });
}
