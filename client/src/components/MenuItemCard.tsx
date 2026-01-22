import { motion } from "framer-motion";
import { type MenuItem } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {item.isBestseller && (
            <Badge className="bg-accent text-accent-foreground font-display uppercase tracking-wider border-none shadow-sm">
              Best Seller
            </Badge>
          )}
          {item.isVeg && (
            <Badge className="bg-green-600 text-white font-display uppercase tracking-wider border-none shadow-sm">
              Veg
            </Badge>
          )}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
            {item.name}
          </h3>
          <span className="text-xl font-bold text-primary">
            ${item.price}
          </span>
        </div>
        
        <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">
          {item.description}
        </p>

        <Button className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold gap-2 group-hover:bg-primary transition-colors duration-300">
          <Plus size={18} /> Add to Order
        </Button>
      </div>
    </motion.div>
  );
}

export function MenuItemSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border h-full flex flex-col">
      <div className="aspect-[4/3] bg-muted animate-pulse" />
      <div className="p-6 flex flex-col gap-4 flex-grow">
        <div className="h-6 bg-muted animate-pulse rounded w-3/4" />
        <div className="h-4 bg-muted animate-pulse rounded w-full" />
        <div className="h-4 bg-muted animate-pulse rounded w-2/3" />
        <div className="mt-auto h-10 bg-muted animate-pulse rounded w-full" />
      </div>
    </div>
  );
}
