import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MenuItemCard, MenuItemSkeleton } from "@/components/MenuItemCard";
import { useCategories, useMenuItems } from "@/hooks/use-menu";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Menu() {
  const [location] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(undefined);
  
  // Parse query param for initial category
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const catId = params.get("category");
    if (catId) {
      setSelectedCategory(Number(catId));
    }
  }, [location]);

  const { data: categories, isLoading: isLoadingCategories } = useCategories();
  const { data: menuItems, isLoading: isLoadingItems } = useMenuItems(selectedCategory);

  return (
    <div className="min-h-screen bg-neutral-50 font-body">
      <Navbar />

      {/* Header */}
      <div className="bg-black pt-32 pb-16 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-4">
            Our <span className="text-primary">Menu</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover our explosive selection of signature rolls, hearty bowls, and bomb combos.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-[80px] z-40 bg-white/95 backdrop-blur shadow-sm border-b border-border py-4">
        <div className="container mx-auto px-4 overflow-x-auto no-scrollbar">
          <div className="flex gap-3 md:justify-center min-w-max">
            <Button
              variant={selectedCategory === undefined ? "default" : "outline"}
              onClick={() => setSelectedCategory(undefined)}
              className={`rounded-full px-6 uppercase font-display tracking-wider ${
                selectedCategory === undefined 
                  ? "bg-primary text-white hover:bg-primary/90" 
                  : "border-gray-300 text-gray-500 hover:text-foreground hover:border-foreground"
              }`}
            >
              All
            </Button>
            {isLoadingCategories ? (
               <div className="flex gap-2">
                 <div className="w-24 h-10 bg-gray-200 rounded-full animate-pulse" />
                 <div className="w-24 h-10 bg-gray-200 rounded-full animate-pulse" />
               </div>
            ) : (
              categories?.map((cat) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-6 uppercase font-display tracking-wider ${
                    selectedCategory === cat.id 
                      ? "bg-primary text-white hover:bg-primary/90" 
                      : "border-gray-300 text-gray-500 hover:text-foreground hover:border-foreground"
                  }`}
                >
                  {cat.name}
                </Button>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {isLoadingItems ? (
            [1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="h-[450px]">
                <MenuItemSkeleton />
              </div>
            ))
          ) : menuItems?.length === 0 ? (
            <div className="col-span-full text-center py-20">
              <h3 className="text-2xl font-bold text-gray-400">No items found in this category.</h3>
            </div>
          ) : (
            menuItems?.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
