import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

// Hooks for Menu Related Data

export function useCategories() {
  return useQuery({
    queryKey: [api.categories.list.path],
    queryFn: async () => {
      const res = await fetch(api.categories.list.path);
      if (!res.ok) throw new Error("Failed to fetch categories");
      return api.categories.list.responses[200].parse(await res.json());
    },
  });
}

export function useMenuItems(categoryId?: number, featured?: boolean) {
  return useQuery({
    queryKey: [api.menuItems.list.path, categoryId, featured],
    queryFn: async () => {
      // Build query string manually or use URLSearchParams
      const params = new URLSearchParams();
      if (categoryId) params.append("categoryId", categoryId.toString());
      if (featured) params.append("featured", "true");
      
      const url = `${api.menuItems.list.path}?${params.toString()}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch menu items");
      return api.menuItems.list.responses[200].parse(await res.json());
    },
  });
}

export function useMenuItem(id: number) {
  return useQuery({
    queryKey: [api.menuItems.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.menuItems.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch menu item");
      return api.menuItems.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useOffers() {
  return useQuery({
    queryKey: [api.offers.list.path],
    queryFn: async () => {
      const res = await fetch(api.offers.list.path);
      if (!res.ok) throw new Error("Failed to fetch offers");
      return api.offers.list.responses[200].parse(await res.json());
    },
  });
}
