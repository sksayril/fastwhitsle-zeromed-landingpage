import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Truck, Home, Info, Briefcase, Users, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/about", label: "About", icon: Info },
    { href: "/services", label: "Services", icon: Briefcase },
    { href: "/careers", label: "Careers", icon: Users },
    { href: "/contact", label: "Contact", icon: Mail },
  ];

  return (
    <>
      {/* Desktop Top Navigation */}
      <nav
        className={cn(
          "hidden lg:block fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-md py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary p-2 rounded-lg text-white group-hover:scale-110 transition-transform">
                <Truck size={24} strokeWidth={2.5} />
              </div>
              <span className={cn(
                "font-display font-bold text-2xl tracking-tight",
                scrolled ? "text-accent" : "text-accent lg:text-white"
              )}>
                Zero<span className="text-primary">Meds</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "font-medium text-sm transition-colors relative hover:text-primary",
                    location === link.href 
                      ? "text-primary font-semibold" 
                      : scrolled ? "text-accent/80" : "text-white/90 hover:text-white"
                  )}
                >
                  {link.label}
                  {location === link.href && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              ))}
              <Link href="/contact">
                <Button 
                  className={cn(
                    "font-semibold rounded-full px-6 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all",
                    scrolled ? "" : "bg-white text-primary hover:bg-white/90"
                  )}
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-xl border-t border-primary/10 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        {/* Decorative Top Border with Gradient */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(16, 185, 129, 0.1) 20px, rgba(16, 185, 129, 0.1) 21px)'
          }} />
        </div>
        
        <div className="flex items-center justify-around px-2 py-3 max-w-md mx-auto relative z-10">
          {navLinks.map((link, idx) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1.5 px-4 py-3 rounded-2xl transition-all duration-300 min-w-[72px] relative group overflow-hidden",
                  isActive
                    ? "text-primary bg-gradient-to-br from-primary/15 to-primary/5 shadow-lg shadow-primary/15 scale-105"
                    : "text-muted-foreground active:bg-accent/5 active:scale-95"
                )}
              >
                {/* Active Background with Animated Gradient */}
                {isActive && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-primary/5 rounded-2xl"
                    />
                    <motion.div
                      animate={{ 
                        x: ['-100%', '100%'],
                        opacity: [0, 0.3, 0]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                  </>
                )}

                {/* Icon Container */}
                <div className={cn(
                  "relative transition-all duration-300 z-10",
                  isActive && "scale-110"
                )}>
                  <motion.div
                    animate={isActive ? { 
                      y: [0, -3, 0],
                    } : {}}
                    transition={{ 
                      duration: 2, 
                      repeat: isActive ? Infinity : 0,
                      ease: "easeInOut"
                    }}
                  >
                    <link.icon 
                      size={26} 
                      className={cn(
                        "transition-all duration-300 relative z-10",
                        isActive 
                          ? "text-primary drop-shadow-md" 
                          : "group-active:scale-110 group-active:text-primary/70"
                      )}
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                  </motion.div>
                  
                  {/* Active Indicator Dot with Pulse */}
                  {isActive && (
                    <>
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-white shadow-lg z-20"
                      />
                      <motion.div
                        animate={{ 
                          scale: [1, 1.5, 1],
                          opacity: [0.6, 0, 0.6]
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"
                      />
                    </>
                  )}
                </div>

                {/* Label */}
                <span className={cn(
                  "text-[11px] font-bold transition-all duration-300 leading-tight relative z-10 tracking-tight",
                  isActive 
                    ? "text-primary drop-shadow-sm" 
                    : "text-muted-foreground group-active:text-primary/70"
                )}>
                  {link.label}
                </span>

                {/* Top Active Indicator Line with Animation */}
                {isActive && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "80%", opacity: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 h-1.5 bg-gradient-to-r from-transparent via-primary to-transparent rounded-b-full"
                  />
                )}

                {/* Subtle Ripple Effect */}
                {isActive && (
                  <motion.div
                    animate={{ 
                      scale: [1, 1.3, 1],
                      opacity: [0.2, 0, 0.2]
                    }}
                    transition={{ 
                      duration: 2.5, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-0 bg-primary/10 rounded-2xl"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
