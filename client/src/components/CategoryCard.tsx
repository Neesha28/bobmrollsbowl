import { motion } from "framer-motion";
import { type Category } from "@shared/schema";
import { Link } from "wouter";

interface CategoryCardProps {
  category: Category;
  index: number;
}

export function CategoryCard({ category, index }: CategoryCardProps) {
  return (
    <Link href={`/menu?category=${category.id}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ scale: 1.03 }}
        className="relative group cursor-pointer rounded-3xl overflow-hidden aspect-[3/4] shadow-xl"
      >
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4">
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white uppercase tracking-tighter text-center drop-shadow-lg group-hover:text-accent transition-colors">
            {category.name}
          </h3>
          <div className="w-12 h-1 bg-accent mt-4 transform scale-0 group-hover:scale-100 transition-transform duration-300" />
        </div>
      </motion.div>
    </Link>
  );
}
