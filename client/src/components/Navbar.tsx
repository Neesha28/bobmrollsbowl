import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "About" },
    { href: "/gallery", label: "Gallery" },
    { href: "/reviews", label: "Reviews" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-100 ${
        isScrolled
          ? "bg-[#E31E24] shadow-lg py-2"
          : "bg-[#E31E24] py-3"
      }`}
      style={{ padding: '0.5rem 5%' }}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo Section (Left) - Increased Size */}
        <Link href="/" className="flex items-center justify-start shrink-0">
          <div className={`transition-all duration-300 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-md ${isScrolled ? 'w-[70px] h-[70px]' : 'w-[90px] h-[90px]'}`}>
            <img src="/images/logo.png" alt="Bomb Rolls and Bowls" className="w-[85%] h-[85%] object-contain" />
          </div>
        </Link>

        {/* Navigation Links (Center) */}
        <div className="hidden lg:flex items-center justify-center flex-1 gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold uppercase tracking-wide transition-all duration-300 hover:text-[#FFD700] relative group ${
                location === link.href ? "text-[#FFD700]" : "text-white"
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 w-full h-[2px] bg-[#FFD700] transition-transform duration-300 origin-left ${location === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
            </Link>
          ))}
        </div>

        {/* Order Now Button (Right) */}
        <div className="hidden lg:block shrink-0">
          <Button 
            className="bg-white text-[#E31E24] hover:bg-black hover:text-white border-2 border-white rounded-full px-8 py-2 font-bold uppercase tracking-wider transition-all duration-300 h-10"
          >
            Order Now
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="lg:hidden flex items-center">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Menu className="w-8 h-8" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#E31E24] text-white border-none w-full sm:w-[400px]">
              <div className="flex justify-between items-center mb-12">
                <SheetTitle className="text-white font-display text-2xl uppercase">Menu</SheetTitle>
              </div>
              <SheetDescription className="hidden">Navigation Menu</SheetDescription>
              <div className="flex flex-col gap-6 mt-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-2xl font-display uppercase font-bold transition-all hover:text-[#FFD700] ${
                      location === link.href ? "text-[#FFD700]" : "text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="h-px bg-white/20 my-4" />
                <Button className="w-full bg-white text-[#E31E24] hover:bg-neutral-100 font-display text-xl py-6 uppercase tracking-widest rounded-full shadow-xl">
                  Order Now
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
