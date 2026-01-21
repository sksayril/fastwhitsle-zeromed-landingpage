import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Box, BarChart3, ShieldCheck, Map, Target, Pill, Cross, Activity, Zap, Clock, Users, TrendingUp, Award, CheckCircle2, Star, Building2, Globe, Smartphone, Database, Lock, Truck, Package, ArrowRightCircle, ShoppingCart, Heart, Lightbulb, Target as TargetIcon, Rocket, Handshake, HelpCircle, ChevronDown, Mail, Phone, MessageSquare, Calendar, FileText, DollarSign, HeadphonesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCounter } from "@/hooks/use-counter";

// Animated Counter Component
function AnimatedCounter({ value, duration = 2000 }: { value: string | number; duration?: number }) {
  const { count, elementRef } = useCounter(value, { duration, startOnView: true });
  
  return (
    <span ref={elementRef}>
      {count}
    </span>
  );
}

export default function Home() {
  const stats = [
    { label: "Metros Covered", value: "700,000+", icon: Map },
    { label: "Non-Metros Reach", value: "800,000+", icon: Target },
    { label: "Annual Growth", value: "22%", icon: BarChart3 },
    { label: "Deliveries", value: "1.2M+", icon: Box },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-4 lg:pt-20 pb-20 lg:pb-16 overflow-hidden bg-gradient-to-br from-accent via-[#0d1f1a] to-[#0a1a15] text-white">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          >
            <source src="/grok-video-999b88dc-b0dc-4fca-9c58-9c4342d7aa10.mp4" type="video/mp4" />
          </video>
          {/* Dark Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/80 via-[#0d1f1a]/70 to-[#0a1a15]/80" />
        </div>

        {/* Animated Gradient Background */}
        <div className="absolute inset-0 z-0">
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-green-500/20 rounded-full blur-3xl"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl" />
        </div>

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>

        {/* Animated Medical Elements Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Floating Pills */}
          {[
            { x: '10%', y: '20%', size: 24, delay: 0 },
            { x: '85%', y: '15%', size: 32, delay: 0.5 },
            { x: '20%', y: '60%', size: 28, delay: 1 },
            { x: '75%', y: '70%', size: 26, delay: 1.5 },
            { x: '50%', y: '30%', size: 30, delay: 2 },
            { x: '30%', y: '80%', size: 22, delay: 2.5 },
            { x: '90%', y: '50%', size: 28, delay: 3 },
            { x: '5%', y: '45%', size: 25, delay: 3.5 }
          ].map((pill, i) => (
            <motion.div
              key={`pill-${i}`}
              initial={{ 
                x: pill.x,
                y: pill.y,
                rotate: 0,
                opacity: 0.1
              }}
              animate={{ 
                x: [
                  pill.x,
                  `${parseFloat(pill.x) + (Math.random() * 20 - 10)}%`,
                  pill.x
                ],
                y: [
                  pill.y,
                  `${parseFloat(pill.y) + (Math.random() * 20 - 10)}%`,
                  pill.y
                ],
                rotate: [0, 180, 360],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                ease: "linear",
                delay: pill.delay
              }}
              className="absolute"
            >
              <Pill 
                size={pill.size} 
                className="text-primary/30"
                strokeWidth={1}
              />
            </motion.div>
          ))}

          {/* Floating Medical Crosses */}
          {[
            { x: '15%', y: '35%', size: 20, delay: 0 },
            { x: '80%', y: '25%', size: 18, delay: 0.7 },
            { x: '25%', y: '75%', size: 22, delay: 1.4 },
            { x: '70%', y: '65%', size: 19, delay: 2.1 },
            { x: '45%', y: '10%', size: 21, delay: 2.8 },
            { x: '55%', y: '85%', size: 17, delay: 3.5 }
          ].map((cross, i) => (
            <motion.div
              key={`cross-${i}`}
              initial={{ 
                x: cross.x,
                y: cross.y,
                rotate: 0,
                opacity: 0.08
              }}
              animate={{ 
                x: [
                  cross.x,
                  `${parseFloat(cross.x) + (Math.random() * 15 - 7.5)}%`,
                  cross.x
                ],
                y: [
                  cross.y,
                  `${parseFloat(cross.y) + (Math.random() * 15 - 7.5)}%`,
                  cross.y
                ],
                rotate: [0, 90, 180, 270, 360],
                opacity: [0.08, 0.15, 0.08]
              }}
              transition={{
                duration: 20 + Math.random() * 10,
                repeat: Infinity,
                ease: "linear",
                delay: cross.delay
              }}
              className="absolute"
            >
              <Cross 
                size={cross.size} 
                className="text-green-400/20"
                strokeWidth={1.5}
              />
            </motion.div>
          ))}

          {/* Floating Activity/Heartbeat Icons */}
          {[
            { x: '40%', y: '25%', size: 25, delay: 0 },
            { x: '60%', y: '55%', size: 22, delay: 0.6 },
            { x: '25%', y: '50%', size: 28, delay: 1.2 },
            { x: '75%', y: '40%', size: 24, delay: 1.8 },
            { x: '50%', y: '75%', size: 26, delay: 2.4 }
          ].map((activity, i) => (
            <motion.div
              key={`activity-${i}`}
              initial={{ 
                x: activity.x,
                y: activity.y,
                scale: 0.8,
                opacity: 0.1
              }}
              animate={{ 
                x: [
                  activity.x,
                  `${parseFloat(activity.x) + (Math.random() * 12 - 6)}%`,
                  activity.x
                ],
                y: [
                  activity.y,
                  `${parseFloat(activity.y) + (Math.random() * 12 - 6)}%`,
                  activity.y
                ],
                scale: [0.8, 1.2, 0.8],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{
                duration: 12 + Math.random() * 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: activity.delay
              }}
              className="absolute"
            >
              <Activity 
                size={activity.size} 
                className="text-emerald-300/25"
                strokeWidth={1.5}
              />
            </motion.div>
          ))}

          {/* Animated Capsule Shapes (SVG) */}
          {[
            { x: '12%', y: '18%', size: 20, delay: 0 },
            { x: '88%', y: '22%', size: 24, delay: 0.4 },
            { x: '18%', y: '68%', size: 22, delay: 0.8 },
            { x: '82%', y: '72%', size: 19, delay: 1.2 },
            { x: '48%', y: '28%', size: 26, delay: 1.6 },
            { x: '32%', y: '78%', size: 21, delay: 2 },
            { x: '92%', y: '48%', size: 23, delay: 2.4 },
            { x: '8%', y: '42%', size: 20, delay: 2.8 },
            { x: '65%', y: '15%', size: 25, delay: 3.2 },
            { x: '35%', y: '88%', size: 18, delay: 3.6 }
          ].map((capsule, i) => (
            <motion.div
              key={`capsule-${i}`}
              initial={{ 
                x: capsule.x,
                y: capsule.y,
                rotate: 0,
                opacity: 0.08
              }}
              animate={{ 
                x: [
                  capsule.x,
                  `${parseFloat(capsule.x) + (Math.random() * 25 - 12.5)}%`,
                  capsule.x
                ],
                y: [
                  capsule.y,
                  `${parseFloat(capsule.y) + (Math.random() * 25 - 12.5)}%`,
                  capsule.y
                ],
                rotate: [0, 180, 360],
                opacity: [0.08, 0.15, 0.08]
              }}
              transition={{
                duration: 18 + Math.random() * 12,
                repeat: Infinity,
                ease: "linear",
                delay: capsule.delay
              }}
              className="absolute"
            >
              <svg
                width={capsule.size}
                height={capsule.size * 0.6}
                viewBox="0 0 40 24"
                className="text-primary/20"
              >
                <ellipse cx="12" cy="12" rx="12" ry="12" fill="currentColor" />
                <rect x="12" y="0" width="16" height="24" rx="12" fill="currentColor" />
                <line x1="12" y1="12" x2="28" y2="12" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
              </svg>
            </motion.div>
          ))}

          {/* Molecular Structure Dots */}
          {[
            { x: '10%', y: '12%', delay: 0 },
            { x: '20%', y: '25%', delay: 0.3 },
            { x: '30%', y: '18%', delay: 0.6 },
            { x: '40%', y: '32%', delay: 0.9 },
            { x: '50%', y: '22%', delay: 1.2 },
            { x: '60%', y: '38%', delay: 1.5 },
            { x: '70%', y: '28%', delay: 1.8 },
            { x: '80%', y: '42%', delay: 2.1 },
            { x: '90%', y: '35%', delay: 2.4 },
            { x: '15%', y: '55%', delay: 2.7 },
            { x: '25%', y: '65%', delay: 3 },
            { x: '35%', y: '58%', delay: 3.3 },
            { x: '45%', y: '72%', delay: 3.6 },
            { x: '55%', y: '68%', delay: 3.9 },
            { x: '65%', y: '78%', delay: 4.2 },
            { x: '75%', y: '82%', delay: 4.5 },
            { x: '85%', y: '75%', delay: 4.8 },
            { x: '95%', y: '88%', delay: 5.1 },
            { x: '5%', y: '62%', delay: 5.4 }
          ].map((molecule, i) => (
            <motion.div
              key={`molecule-${i}`}
              initial={{ 
                x: molecule.x,
                y: molecule.y,
                scale: 0
              }}
              animate={{ 
                x: [
                  molecule.x,
                  `${parseFloat(molecule.x) + (Math.random() * 10 - 5)}%`,
                  molecule.x
                ],
                y: [
                  molecule.y,
                  `${parseFloat(molecule.y) + (Math.random() * 10 - 5)}%`,
                  molecule.y
                ],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 8 + Math.random() * 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: molecule.delay
              }}
              className="absolute w-2 h-2 bg-primary/20 rounded-full"
            />
          ))}
        </div>

        {/* Floating Orbs */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            x: [0, 15, 0]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 6, 
            ease: "easeInOut" 
          }}
          className="absolute top-20 right-20 w-24 h-24 bg-primary/30 rounded-full blur-2xl z-0"
        />
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            x: [0, -15, 0]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 8, 
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-32 left-32 w-28 h-28 bg-green-500/20 rounded-full blur-2xl z-0"
        />

        <div className="container-padding max-w-7xl mx-auto relative z-10 w-full">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold mb-6 backdrop-blur-sm">
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                Revolutionizing Pharma Logistics
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold leading-tight mb-6 text-white"
            >
              Hyperlocal Platform for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-green-400 to-emerald-300 animate-gradient bg-[length:200%_auto]">
                Retail Pharma
              </span>{' '}
              Procurement
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              Creating a deep reach B2B ecosystem that connects manufacturers, distributors, and retailers with efficiency and speed.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              <Link href="/contact">
                <Button 
                  size="default" 
                  className="text-base px-6 py-3 rounded-full shadow-xl shadow-primary/30 hover:scale-105 transition-all duration-300 bg-primary hover:bg-primary/90 text-white border-0"
                >
                  Partner With Us <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/services">
                <Button 
                  variant="outline" 
                  size="default" 
                  className="text-base px-6 py-3 rounded-full border-2 border-white/30 hover:bg-white/10 text-white backdrop-blur-sm hover:border-white/50 transition-all duration-300"
                >
                  Explore Services
                </Button>
              </Link>
            </motion.div>

            {/* Connected Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
            >
              {[
                { label: "Active Deliveries", value: "12,450+", icon: Box },
                { label: "Network Reach", value: "1.5M+", icon: Map },
                { label: "Partners", value: "8,500+", icon: ShieldCheck },
                { label: "Growth Rate", value: "22%", icon: BarChart3 }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 + idx * 0.1 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 hover:bg-white/10 hover:border-primary/30 transition-all duration-300 cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="bg-primary/20 w-10 h-10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <stat.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white mb-1">
                      <AnimatedCounter value={stat.value} duration={2500} />
                    </h3>
                    <p className="text-xs text-white/80 font-medium">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Decorative Connection Lines */}
        <svg className="absolute bottom-0 left-0 w-full h-24 z-0" viewBox="0 0 1200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120 L200 80 L400 100 L600 60 L800 90 L1000 70 L1200 100 L1200 120 L0 120 Z" fill="white" opacity="0.05" />
        </svg>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white relative -mt-10 rounded-t-[50px] z-20">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-secondary/50 p-8 rounded-2xl hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-primary/10 group"
              >
                <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                  <stat.icon size={28} />
                </div>
                <h3 className="text-4xl font-display font-bold text-accent mb-2">
                  <AnimatedCounter value={stat.value} duration={2000} />
                </h3>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Bridging the Gap in Pharma Logistics</h2>
            <p className="text-muted-foreground text-lg">We identify critical bottlenecks in the pharmaceutical supply chain and solve them with technology-driven precision.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 md:order-1"
            >
              <h3 className="text-3xl font-display font-bold mb-6">The Challenge</h3>
              <ul className="space-y-6">
                {[
                  "Fragmented distribution networks causing delays",
                  "Lack of real-time visibility in transit",
                  "Inefficient inventory management at retail level",
                  "High operational costs for last-mile delivery"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="bg-red-100 p-2 rounded-full text-red-500 mt-1">
                      <div className="w-2 h-2 bg-current rounded-full" />
                    </div>
                    <p className="text-lg text-gray-700">{item}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="order-1 md:order-2 relative"
            >
              <div className="absolute inset-0 bg-red-500/5 rounded-3xl transform rotate-3" />
              <img 
                src="/images/challenges.png" 
                alt="Challenges" 
                className="relative rounded-3xl shadow-lg w-full"
                onError={(e) => e.currentTarget.src = "https://images.unsplash.com/photo-1587560699334-cc4da63c2409?w=800&q=80"}
              />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/5 rounded-3xl transform -rotate-3" />
              <img 
                src="/images/solutions.png" 
                alt="Solutions" 
                className="relative rounded-3xl shadow-lg w-full"
                onError={(e) => e.currentTarget.src = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"}
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-display font-bold mb-6">Our Solution</h3>
              <ul className="space-y-6">
                {[
                  "Unified tech-enabled platform for seamless procurement",
                  "Real-time tracking and predictive analytics",
                  "Smart inventory replenishment systems",
                  "Optimized route planning for faster delivery"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="bg-primary/10 p-2 rounded-full text-primary mt-1">
                      <ShieldCheck size={16} />
                    </div>
                    <p className="text-lg text-gray-700">{item}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/services">
                  <Button className="rounded-full px-8">Discover Our Ecosystem</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Why Choose Zero Meds</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Powerful Features for Modern Pharma Logistics</h2>
            <p className="text-muted-foreground text-lg">Comprehensive solutions designed to streamline your pharmaceutical supply chain operations.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast Delivery",
                description: "Same-day and next-day delivery options with real-time tracking across 1500+ cities.",
                color: "text-yellow-500"
              },
              {
                icon: Database,
                title: "Smart Inventory Management",
                description: "AI-powered inventory optimization with automated reordering and stock alerts.",
                color: "text-blue-500"
              },
              {
                icon: ShieldCheck,
                title: "100% Compliance",
                description: "Full regulatory compliance with temperature-controlled storage and digital documentation.",
                color: "text-green-500"
              },
              {
                icon: TrendingUp,
                title: "Data Analytics",
                description: "Advanced analytics dashboard with insights on sales trends, inventory turnover, and demand forecasting.",
                color: "text-purple-500"
              },
              {
                icon: Smartphone,
                title: "Mobile App Access",
                description: "Manage orders, track deliveries, and access reports on-the-go with our intuitive mobile application.",
                color: "text-pink-500"
              },
              {
                icon: Lock,
                title: "Secure Transactions",
                description: "Bank-grade security with encrypted transactions and secure payment gateways for all transactions.",
                color: "text-red-500"
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-border hover:shadow-xl transition-all group"
              >
                <div className={`bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all ${feature.color}`}>
                  <feature.icon size={28} className="group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Simple Process</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">How Zero Meds Works</h2>
            <p className="text-muted-foreground text-lg">Get started in minutes and transform your pharmaceutical procurement process.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Continuous Flow Line Background (Desktop Only) */}
            <motion.div
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
              className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 z-0"
            >
              <svg className="w-full h-full" viewBox="0 0 100 1" preserveAspectRatio="none">
                <motion.path
                  d="M 0 0.5 Q 25 0.5, 50 0.5 T 100 0.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  className="text-primary"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
                />
              </svg>
            </motion.div>

            {[
              {
                step: "01",
                title: "Sign Up & Onboard",
                description: "Create your account and complete the quick onboarding process. Our team will guide you through setup.",
                icon: Users
              },
              {
                step: "02",
                title: "Browse Catalog",
                description: "Access our extensive catalog of pharmaceutical products from verified manufacturers and distributors.",
                icon: Package
              },
              {
                step: "03",
                title: "Place Orders",
                description: "Place orders through our platform with instant pricing, availability checks, and automated inventory sync.",
                icon: ShoppingCart
              },
              {
                step: "04",
                title: "Track & Receive",
                description: "Monitor your orders in real-time and receive deliveries with full documentation and compliance certificates.",
                icon: Truck
              }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  delay: idx * 0.3,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100
                }}
                className="relative"
              >
                {/* Animated Connecting Line with Flow Effect */}
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-1 z-0 overflow-visible">
                    {/* Base Line */}
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ 
                        delay: idx * 0.3 + 0.5,
                        duration: 0.6,
                        ease: "easeOut"
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-primary/30 via-primary/50 to-primary/30 origin-left rounded-full"
                    />
                    
                    {/* Animated Glow Line */}
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: idx * 0.3 + 0.5,
                        duration: 0.6,
                        ease: "easeOut"
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/60 to-primary/20 origin-left rounded-full blur-sm"
                    />

                    {/* Flowing Particle/Dot */}
                    <motion.div
                      initial={{ x: -4, opacity: 0 }}
                      whileInView={{ x: 32, opacity: [0, 1, 1, 0] }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: idx * 0.3 + 0.7,
                        duration: 1.2,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatDelay: 2
                      }}
                      className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full shadow-lg shadow-primary/50"
                    />

                    {/* Arrow Icon */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180, opacity: 0 }}
                      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: idx * 0.3 + 1.0,
                        duration: 0.4,
                        type: "spring",
                        stiffness: 200
                      }}
                      className="absolute -right-2 -top-2"
                    >
                      <motion.div
                        animate={{ 
                          x: [0, 3, 0],
                          scale: [1, 1.2, 1]
                        }}
                        transition={{ 
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <ArrowRightCircle className="text-primary drop-shadow-lg" size={18} fill="currentColor" fillOpacity={0.2} />
                      </motion.div>
                    </motion.div>

                    {/* Pulse Effect */}
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: [0, 1.5, 2], opacity: [0, 0.5, 0] }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: idx * 0.3 + 0.8,
                        duration: 1,
                        repeat: Infinity,
                        repeatDelay: 2
                      }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full"
                    />
                  </div>
                )}

                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-border text-center group relative overflow-hidden"
                >
                  {/* Animated Background Gradient */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.3 + 0.2, duration: 0.5 }}
                    className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  {/* Animated Step Number */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      delay: idx * 0.3 + 0.1,
                      duration: 0.5,
                      type: "spring",
                      stiffness: 200
                    }}
                    className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary font-bold text-xl relative z-10 group-hover:bg-primary group-hover:text-white transition-colors duration-300"
                  >
                    {step.step}
                  </motion.div>

                  {/* Animated Icon */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      delay: idx * 0.3 + 0.2,
                      duration: 0.4,
                      type: "spring"
                    }}
                    className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-6 relative z-10 group-hover:bg-primary transition-colors duration-300"
                  >
                    <motion.div
                      animate={{ 
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 3,
                        delay: idx * 0.5
                      }}
                    >
                      <step.icon size={28} className="text-primary group-hover:text-white transition-colors duration-300" />
                    </motion.div>
                  </motion.div>

                  {/* Animated Title */}
                  <motion.h3
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.3 + 0.3, duration: 0.4 }}
                    className="text-xl font-display font-bold mb-3 relative z-10"
                  >
                    {step.title}
                  </motion.h3>

                  {/* Animated Description */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.3 + 0.4, duration: 0.4 }}
                    className="text-muted-foreground text-sm leading-relaxed relative z-10"
                  >
                    {step.description}
                  </motion.p>

                  {/* Pulse Effect on Hover */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1.5, opacity: [0, 0.3, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute inset-0 rounded-2xl border-2 border-primary/30"
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Client Success</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">What Our Partners Say</h2>
            <p className="text-muted-foreground text-lg">Hear from retailers and distributors who have transformed their operations with Zero Meds.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Rajesh Kumar",
                role: "Owner, HealthCare Pharmacy",
                location: "Mumbai, Maharashtra",
                content: "Zero Meds has revolutionized our procurement process. We've reduced inventory costs by 30% and improved delivery times significantly. The platform is intuitive and the support team is exceptional.",
                rating: 5
              },
              {
                name: "Priya Sharma",
                role: "Operations Manager, MedSupply Chain",
                location: "Delhi, NCR",
                content: "The real-time tracking and analytics features have given us complete visibility into our supply chain. We can now make data-driven decisions and optimize our inventory like never before.",
                rating: 5
              },
              {
                name: "Amit Patel",
                role: "CEO, PharmaDist Network",
                location: "Bangalore, Karnataka",
                content: "As a distributor, Zero Meds has helped us reach more retailers efficiently. The shared logistics model has reduced our delivery costs by 25% while improving customer satisfaction.",
                rating: 5
              }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 p-8 rounded-2xl border border-border hover:shadow-lg transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.content}"</p>
                <div className="border-t border-border pt-6">
                  <h4 className="font-bold text-accent mb-1">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground mb-1">{testimonial.role}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Reach</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Serving Diverse Healthcare Sectors</h2>
            <p className="text-muted-foreground text-lg">We cater to various segments of the pharmaceutical and healthcare industry.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Retail Pharmacies", count: "45,000+", icon: Building2 },
              { name: "Hospital Chains", count: "2,500+", icon: Building2 },
              { name: "Clinics", count: "12,000+", icon: Building2 },
              { name: "Distributors", count: "8,500+", icon: Globe }
            ].map((industry, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all text-center group"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                  <industry.icon size={24} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-display font-bold text-accent mb-2">{industry.count}</h3>
                <p className="text-muted-foreground font-medium">{industry.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Platform Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Technology</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Built for Scale & Performance</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our platform leverages cutting-edge technology to deliver seamless experiences at scale, handling millions of transactions with 99.9% uptime.
              </p>
              <div className="space-y-6">
                {[
                  "Cloud-native architecture with auto-scaling capabilities",
                  "Real-time data synchronization across all devices",
                  "AI-powered demand forecasting and inventory optimization",
                  "Blockchain-based supply chain traceability",
                  "Mobile-first design with offline capabilities",
                  "Enterprise-grade security and compliance"
                ].map((tech, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="bg-primary/10 p-2 rounded-lg text-primary mt-1 shrink-0">
                      <CheckCircle2 size={20} />
                    </div>
                    <p className="text-muted-foreground text-lg">{tech}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/services">
                  <Button className="rounded-full px-8">Explore Technology</Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-green-500/20 rounded-3xl blur-2xl" />
              <div className="relative bg-gradient-to-br from-primary/10 to-green-500/10 p-12 rounded-3xl border border-primary/20">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { label: "Uptime", value: "99.9%", icon: Clock },
                    { label: "Response Time", value: "<100ms", icon: Zap },
                    { label: "Transactions", value: "10M+", icon: Database },
                    { label: "Users", value: "65K+", icon: Users }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white/80 backdrop-blur-sm p-6 rounded-xl text-center">
                      <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                      <h3 className="text-2xl font-bold text-accent mb-1">
                        <AnimatedCounter value={stat.value} duration={2000} />
                      </h3>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Recognition</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Awards & Recognition</h2>
            <p className="text-muted-foreground text-lg">Our commitment to excellence has been recognized by industry leaders.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Best Logistics Platform 2024", org: "Pharma Excellence Awards" },
              { title: "Innovation in Supply Chain", org: "Healthcare Innovation Summit" },
              { title: "Top B2B Platform", org: "Digital India Awards" },
              { title: "Customer Choice Award", org: "Retail Pharmacy Association" }
            ].map((award, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-border hover:shadow-xl transition-all text-center group"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                  <Award size={32} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-accent mb-2">{award.title}</h3>
                <p className="text-sm text-muted-foreground">{award.org}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-bold tracking-wider uppercase text-sm">About Zero Meds</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Transforming Pharmaceutical Supply Chain</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Zero Meds is a technology-first logistics company dedicated to solving the complex challenges of the pharmaceutical supply chain in emerging markets. Founded with a vision to make healthcare accessible through efficient distribution.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We connect manufacturers, distributors, and retailers on a single unified platform. Our hyperlocal approach ensures that essential medicines reach even the most remote locations with speed, reliability, and compliance.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-secondary/50 p-6 rounded-xl">
                  <h4 className="text-3xl font-bold text-primary mb-1">5+</h4>
                  <p className="text-sm font-medium text-muted-foreground">Years Experience</p>
                </div>
                <div className="bg-secondary/50 p-6 rounded-xl">
                  <h4 className="text-3xl font-bold text-primary mb-1">200+</h4>
                  <p className="text-sm font-medium text-muted-foreground">Team Members</p>
                </div>
              </div>
              <Link href="/about">
                <Button className="rounded-full px-8">Learn More About Us</Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-green-500/20 rounded-3xl blur-xl" />
              <div className="relative bg-gradient-to-br from-primary/10 to-green-500/10 p-12 rounded-3xl border border-primary/20">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: Heart, label: "Patient Care", value: "1M+" },
                    { icon: Building2, label: "Cities Covered", value: "1,500+" },
                    { icon: Package, label: "Products", value: "50K+" },
                    { icon: Users, label: "Active Users", value: "65K+" }
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white/80 backdrop-blur-sm p-6 rounded-xl text-center"
                    >
                      <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                      <h3 className="text-2xl font-bold text-accent mb-1">
                        <AnimatedCounter value={stat.value} duration={2000} />
                      </h3>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white border border-border p-10 rounded-2xl shadow-lg relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-colors group-hover:bg-primary/10" />
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-primary">
                <TargetIcon size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To revolutionize the pharma supply chain by building a resilient, transparent, and efficient distribution network that ensures every patient has access to quality medicines when they need them, regardless of their location.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-accent text-white p-10 rounded-2xl shadow-lg relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full transition-colors group-hover:bg-white/10" />
              <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-white">
                <Lightbulb size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Our Vision</h3>
              <p className="text-white/80 leading-relaxed">
                To be the most trusted and extensive B2B healthcare ecosystem in the world, driving innovation and growth for all our partners through technology and operational excellence.
              </p>
            </motion.div>
          </div>

          {/* Core Values */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Values</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">What Drives Us</h2>
            <p className="text-muted-foreground text-lg">The principles that guide everything we do at Zero Meds.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: ShieldCheck, 
                title: "Integrity First", 
                desc: "We operate with absolute transparency and honesty in all our dealings, building trust through ethical practices." 
              },
              { 
                icon: Heart, 
                title: "Customer Obsession", 
                desc: "Our partners' success is our success. We go the extra mile to ensure their satisfaction and growth." 
              },
              { 
                icon: Rocket, 
                title: "Innovation", 
                desc: "We constantly challenge the status quo to find better ways of doing things, leveraging cutting-edge technology." 
              },
              { 
                icon: Zap, 
                title: "Speed & Agility", 
                desc: "In healthcare, time matters. We move fast and adapt faster to meet the evolving needs of the market." 
              },
              { 
                icon: CheckCircle2, 
                title: "Reliability", 
                desc: "We deliver on our promises, every single time, without exception. Consistency is our commitment." 
              },
              { 
                icon: Handshake, 
                title: "Partnership", 
                desc: "We believe in building long-term relationships with our partners, growing together in the healthcare ecosystem." 
              }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all border border-border text-center group"
              >
                <div className="flex justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Benefits Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Why Partner With Us</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Benefits of Joining Zero Meds</h2>
            <p className="text-muted-foreground text-lg">Discover the advantages of being part of India's fastest-growing pharmaceutical logistics network.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: DollarSign,
                title: "Cost Savings",
                description: "Reduce procurement costs by up to 25% through bulk purchasing and optimized logistics.",
                color: "text-green-600"
              },
              {
                icon: Clock,
                title: "Time Efficiency",
                description: "Save hours daily with automated ordering, inventory management, and real-time tracking.",
                color: "text-blue-600"
              },
              {
                icon: TrendingUp,
                title: "Business Growth",
                description: "Access to analytics and insights that help you make data-driven decisions and grow faster.",
                color: "text-purple-600"
              },
              {
                icon: ShieldCheck,
                title: "Compliance Assurance",
                description: "100% regulatory compliance with automated documentation and audit trails.",
                color: "text-emerald-600"
              },
              {
                icon: Users,
                title: "Network Access",
                description: "Connect with thousands of verified manufacturers, distributors, and retailers.",
                color: "text-orange-600"
              },
              {
                icon: HeadphonesIcon,
                title: "24/7 Support",
                description: "Round-the-clock customer support to assist you whenever you need help.",
                color: "text-pink-600"
              }
            ].map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-border hover:shadow-xl transition-all group"
              >
                <div className={`bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors ${benefit.color}`}>
                  <benefit.icon size={28} className="group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Got Questions?</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg">Find answers to common questions about Zero Meds platform and services.</p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "How do I get started with Zero Meds?",
                answer: "Getting started is easy! Simply sign up on our platform, complete the quick onboarding process, and our team will guide you through setup. You can start placing orders within 24 hours."
              },
              {
                question: "What are the minimum order requirements?",
                answer: "We have flexible minimum order requirements that vary by product category. Most products have no minimum order, while some bulk items may have minimum quantities. Check product details for specific requirements."
              },
              {
                question: "How does delivery tracking work?",
                answer: "Once your order is confirmed, you'll receive a tracking number. You can monitor your order in real-time through our mobile app or web platform, with updates at every stage of the delivery process."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept multiple payment methods including credit/debit cards, net banking, UPI, and we also offer flexible payment terms for verified partners including credit facilities and EMI options."
              },
              {
                question: "Is my data secure on the platform?",
                answer: "Absolutely! We use bank-grade encryption and follow industry best practices for data security. Your business information and transactions are protected with enterprise-level security measures."
              },
              {
                question: "Can I integrate Zero Meds with my existing systems?",
                answer: "Yes! We offer API integrations and can work with most inventory management and ERP systems. Our technical team will help you set up seamless integration with your existing infrastructure."
              }
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 border border-border rounded-xl p-6 hover:shadow-md transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary shrink-0 mt-1">
                    <HelpCircle size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-accent mb-2 group-hover:text-primary transition-colors">
                      {faq.question}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Link href="/contact">
              <Button variant="outline" className="rounded-full px-8">
                Contact Support
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Success Stories</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Real Results from Real Partners</h2>
            <p className="text-muted-foreground text-lg">See how Zero Meds has helped businesses transform their operations.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                metric: "35%",
                label: "Cost Reduction",
                description: "Average cost savings achieved by our retail pharmacy partners",
                icon: DollarSign
              },
              {
                metric: "50%",
                label: "Faster Delivery",
                description: "Reduction in average delivery time compared to traditional methods",
                icon: Clock
              },
              {
                metric: "40%",
                label: "Inventory Efficiency",
                description: "Improvement in inventory turnover ratio for our distributors",
                icon: TrendingUp
              }
            ].map((story, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="bg-white p-8 rounded-2xl border border-border text-center hover:shadow-xl transition-all group"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                  <story.icon size={32} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-5xl font-display font-bold text-primary mb-2">
                  <AnimatedCounter value={story.metric} duration={2000} />
                </h3>
                <p className="text-lg font-bold text-accent mb-3">{story.label}</p>
                <p className="text-muted-foreground text-sm">{story.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Started Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="bg-gradient-to-br from-primary/10 to-green-500/10 rounded-3xl p-12 md:p-16 border border-primary/20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-primary font-bold tracking-wider uppercase text-sm">Get Started Today</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">Ready to Transform Your Business?</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Join thousands of successful partners who have revolutionized their pharmaceutical supply chain with Zero Meds. Start your journey today and experience the difference.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    "Free onboarding and setup assistance",
                    "No long-term contracts required",
                    "24/7 dedicated support team",
                    "Flexible payment options"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="text-primary shrink-0" size={20} />
                      <p className="text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact">
                    <Button size="lg" className="rounded-full px-8 shadow-lg">
                      Start Free Trial
                    </Button>
                  </Link>
                  <Link href="/services">
                    <Button size="lg" variant="outline" className="rounded-full px-8">
                      View Pricing
                    </Button>
                  </Link>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-6"
              >
                {[
                  { icon: Mail, label: "Email Us", value: "contact@zeromeds.com", color: "bg-blue-500/10 text-blue-600" },
                  { icon: Phone, label: "Call Us", value: "+91 98765 43210", color: "bg-green-500/10 text-green-600" },
                  { icon: MessageSquare, label: "Live Chat", value: "Available 24/7", color: "bg-purple-500/10 text-purple-600" },
                  { icon: Calendar, label: "Schedule Demo", value: "Book a call", color: "bg-orange-500/10 text-orange-600" }
                ].map((contact, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white p-6 rounded-xl border border-border hover:shadow-lg transition-all text-center group"
                  >
                    <div className={`${contact.color} w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <contact.icon size={24} />
                    </div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{contact.label}</p>
                    <p className="text-sm font-bold text-accent">{contact.value}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="max-w-4xl mx-auto container-padding text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Ready to Transform Your Supply Chain?</h2>
          <p className="text-base md:text-lg text-white/70 mb-8 max-w-2xl mx-auto">Join thousands of partners who trust Zero Meds for their pharmaceutical logistics needs.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="default" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-3 text-base shadow-lg shadow-primary/20">
                Get in Touch
              </Button>
            </Link>
            <Link href="/about">
              <Button size="default" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-3 text-base">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
