import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CategoryCard } from "@/components/CategoryCard";
import { Button } from "@/components/ui/button";
import { useCategories } from "@/hooks/use-menu";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const HERO_IMAGES = [
  "/images/hero-food-1.jpg",
  "/images/hero-food-2.jpg",
  "/images/hero-food-3.jpg"
];

export default function Home() {
  const { data: categories } = useCategories();
  const [focusIndex, setFocusIndex] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000);

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const getIndices = () => {
    const left = (focusIndex + 1) % HERO_IMAGES.length;
    const right = (focusIndex + 2) % HERO_IMAGES.length;
    return { left, focus: focusIndex, right };
  };

  const { left, focus, right } = getIndices();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white font-body selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      <Navbar />

      {/* Hero Section - Optimized Single-Screen View */}
      <section className="relative min-h-[100svh] flex items-center bg-[#E31E24] overflow-hidden pt-20 pb-8">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-8 h-full">
          
          {/* Left Column: Text and Info Card */}
          <div className="flex-1 flex flex-col items-start text-left z-10 w-full max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <h1 className="text-4xl md:text-5xl lg:text-[4.5rem] font-display font-bold text-white uppercase leading-[0.85] tracking-tight mb-4 drop-shadow-lg">
                GOODNESS<br/>
                ROLLED<br/>
                WITH LOVE
              </h1>
              <p className="text-white text-base md:text-lg font-bold max-w-lg leading-tight mb-8">
                Welcome to Bomb Rolls and Bowls where every bite is a flavor bomb waiting to detonate!
              </p>
            </motion.div>

            {/* Optimized White Info Card - Positioned Lower */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="bg-white rounded-[1.5rem] p-4 md:p-6 w-full max-w-lg relative shadow-[0_20px_50px_rgba(0,0,0,0.3)] mt-8 md:mt-12"
            >
              {/* Logo Container Inside Card */}
              <div className="absolute -top-10 left-6">
                <div className="w-20 h-20 bg-white rounded-full p-1 shadow-lg border-2 border-white">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                    <img src="/images/logo.png" alt="Logo" className="w-[85%] h-[85%] object-contain" />
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <div className="flex flex-wrap items-center gap-2 text-black font-extrabold uppercase tracking-tighter text-lg md:text-2xl mb-4">
                  <span>ROLLS</span>
                  <span className="text-[#E31E24]">•</span>
                  <span>BOWLS</span>
                  <span className="text-[#E31E24]">•</span>
                  <span>SALADS</span>
                  <span className="text-[#E31E24]">•</span>
                  <span>PANINI</span>
                </div>
                
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-gray-400 text-[10px] uppercase font-bold tracking-tighter mb-1">Starting from</span>
                    <span className="text-[#E31E24] text-2xl font-display font-bold">
                      ₹ 100
                    </span>
                  </div>
                  
                  <Link href="/menu">
                    <Button className="bg-[#E31E24] hover:bg-black text-white font-display text-sm px-8 py-5 uppercase tracking-widest rounded-full transition-all duration-300">
                      Order Now
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: V-Style Image Layout */}
          <div className="flex-1 w-full flex items-center justify-center relative min-h-[350px] md:min-h-[450px] lg:min-h-[500px]">
            <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center scale-90 lg:scale-100">
              
              {/* Left Thumbnail (Partially Visible) */}
              <motion.div
                key={`left-${left}`}
                initial={{ opacity: 0, scale: 0.7, x: -10, rotate: -5 }}
                animate={{ opacity: 0.5, scale: 0.75, x: -100, rotate: -10, filter: "blur(1px)" }}
                transition={{ duration: 0.8 }}
                className="absolute z-0 w-1/2 aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white/20"
              >
                <img src={HERO_IMAGES[left]} className="w-full h-full object-cover grayscale-[20%]" alt="" />
              </motion.div>

              {/* Right Thumbnail (Partially Visible) */}
              <motion.div
                key={`right-${right}`}
                initial={{ opacity: 0, scale: 0.7, x: 10, rotate: 5 }}
                animate={{ opacity: 0.5, scale: 0.75, x: 100, rotate: 10, filter: "blur(1px)" }}
                transition={{ duration: 0.8 }}
                className="absolute z-0 w-1/2 aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white/20"
              >
                <img src={HERO_IMAGES[right]} className="w-full h-full object-cover grayscale-[20%]" alt="" />
              </motion.div>

              {/* Focus Image (Center/Highlighted) */}
              <motion.div
                key={`focus-${focus}`}
                initial={{ opacity: 0, scale: 0.85, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute z-20 w-[75%] aspect-square rounded-[2rem] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.5)] border-4 md:border-8 border-white"
              >
                <img src={HERO_IMAGES[focus]} className="w-full h-full object-cover" alt="" />
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-start gap-12">
            <div className="flex-1 space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-[#E31E24] font-bold text-base uppercase tracking-wider mb-1 block">Welcome</span>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-black uppercase leading-[0.9] tracking-tighter mb-6">
                  WE WRAP THE<br/>
                  BEST ROLLS IN<br/>
                  THE COUNTRY
                </h2>
                <div className="space-y-4 text-gray-600 text-base md:text-lg leading-relaxed font-medium max-w-lg">
                  <p>Bomb Rolls and Bowls being a QSR in India, Serving Rolls since 2009, customers find it easy to Dine IN. Delivering a heavy meal with great quality at an affordable price.</p>
                  <p>Meals that will curb your hunger! With a Healthy and Pocket-friendly array of Veg and Non Veg on-the-go rolls, people prefer Bomb Rolls and Bowls as "A Grab and GO"</p>
                </div>
              </motion.div>

              <Link href="/about">
                <Button className="bg-black text-white hover:bg-gray-800 px-8 py-6 text-base font-bold uppercase tracking-widest rounded-sm transition-all duration-300 mt-2">
                  More About Us
                </Button>
              </Link>
            </div>

            <div className="flex-1 relative w-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10"
              >
                <img src="/images/storefront.jpg" alt="Our Store" className="w-full h-auto rounded-2xl shadow-xl" />
              </motion.div>
              <div className="absolute -bottom-6 -right-2 bg-[#E31E24] text-white p-4 rounded-xl shadow-lg z-20 hidden md:block">
                <div className="text-2xl font-bold">Since 2009</div>
                <div className="text-[10px] uppercase tracking-widest font-bold">Serving Flavor Bombs</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-[#FFFBEB]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center">
             <div>
                <div className="text-5xl font-display font-bold text-[#E31E24] mb-1">500+</div>
                <div className="text-gray-500 font-bold uppercase tracking-widest text-xs">Happy Customers</div>
             </div>
             <div>
                <div className="text-5xl font-display font-bold text-[#E31E24] mb-1">10,000+</div>
                <div className="text-gray-500 font-bold uppercase tracking-widest text-xs">Bowls Served</div>
             </div>
             <div>
                <div className="text-5xl font-display font-bold text-[#E31E24] mb-1">100%</div>
                <div className="text-gray-500 font-bold uppercase tracking-widest text-xs">Natural Ingredients</div>
             </div>
          </div>
        </div>
      </section>

      {/* Floating Buttons */}
      <AnimatePresence>
        {showScrollTop && (
          <div className="fixed bottom-6 right-6 z-[100]">
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={scrollToTop}
              className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#E31E24] transition-colors"
            >
              <ArrowUp className="w-6 h-6" />
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
