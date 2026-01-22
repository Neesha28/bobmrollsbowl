import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useOffers } from "@/hooks/use-menu";
import { Button } from "@/components/ui/button";
import { Loader2, Tag, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Offers() {
  const { data: offers, isLoading } = useOffers();

  return (
    <div className="min-h-screen bg-background font-body flex flex-col">
      <Navbar />

      <div className="bg-primary pt-32 pb-16 text-white text-center relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-4">
            Special <span className="text-accent">Deals</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Grab these bomb deals before they explode! Limited time offers.
          </p>
        </div>
      </div>

      <div className="flex-grow container mx-auto px-4 py-16">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {offers?.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-3xl p-8 border-2 flex flex-col justify-between ${
                  offer.active 
                    ? "bg-white border-primary/20 shadow-xl" 
                    : "bg-gray-100 border-gray-200 opacity-70"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
                      offer.active ? "bg-accent/20 text-yellow-700" : "bg-gray-200 text-gray-500"
                    }`}>
                      {offer.active ? <Clock size={12} /> : "Expired"}
                      {offer.active ? "Active Now" : "Ended"}
                    </span>
                    <span className="px-3 py-1 bg-red-100 text-primary rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                      <Tag size={12} /> Special
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-display font-bold mb-3 uppercase text-foreground">
                    {offer.title}
                  </h3>
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-dashed border-gray-200">
                  {offer.active ? (
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                      {offer.discountCode && (
                        <div className="bg-neutral-100 px-6 py-3 rounded-lg border border-neutral-200">
                          <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">Use Code</span>
                          <span className="text-2xl font-mono font-bold text-primary tracking-wider">{offer.discountCode}</span>
                        </div>
                      )}
                      <Link href="/menu">
                        <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white font-display uppercase tracking-wider shadow-lg shadow-primary/20">
                          Order Now <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <Button disabled variant="outline" className="w-full">Offer Unavailable</Button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
