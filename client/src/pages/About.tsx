import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { CheckCircle2, Target, Lightbulb, Users, Map, Package, TrendingUp, Award, Calendar, Rocket, ShieldCheck, Heart, Handshake, Zap, Building2, Globe, BarChart3, Star } from "lucide-react";
import { Link } from "wouter";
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

export default function About() {
  return (
    <div className="min-h-screen">
      <PageHeader 
        title="About Us" 
        subtitle="Building the future of pharmaceutical logistics infrastructure in India."
        image="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80"
      />

      <section className="py-16">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-display font-bold mb-4">Who We Are</h2>
              <p className="text-base text-muted-foreground mb-4 leading-relaxed">
                Zero Meds is a technology-first logistics company dedicated to solving the complex challenges of the pharmaceutical supply chain in emerging markets.
              </p>
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                Founded with a vision to make healthcare accessible through efficient distribution, we connect manufacturers, distributors, and retailers on a single unified platform. Our hyperlocal approach ensures that essential medicines reach even the most remote locations with speed and reliability.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-secondary/50 p-4 rounded-xl">
                  <h4 className="text-2xl font-bold text-primary mb-1">
                    <AnimatedCounter value="5+" duration={1500} />
                  </h4>
                  <p className="text-xs font-medium">Years Experience</p>
                </div>
                <div className="bg-secondary/50 p-4 rounded-xl">
                  <h4 className="text-2xl font-bold text-primary mb-1">
                    <AnimatedCounter value="200+" duration={2000} />
                  </h4>
                  <p className="text-xs font-medium">Team Members</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-green-500/20 rounded-3xl blur-xl" />
              <img 
                src="/images/ecosystem.png" 
                alt="Our Ecosystem" 
                className="relative w-full rounded-2xl shadow-2xl border border-border"
                onError={(e) => e.currentTarget.src = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"}
              />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white border border-border p-8 rounded-2xl shadow-lg relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full transition-colors group-hover:bg-primary/10" />
              <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-primary">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">Our Mission</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                To revolutionize the pharma supply chain by building a resilient, transparent, and efficient distribution network that ensures every patient has access to quality medicines when they need them.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-accent text-white p-8 rounded-2xl shadow-lg relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full transition-colors group-hover:bg-white/10" />
              <div className="bg-white/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-white">
                <Lightbulb size={24} />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">Our Vision</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                To be the most trusted and extensive B2B healthcare ecosystem in the world, driving innovation and growth for all our partners through technology and operational excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <h2 className="text-2xl font-display font-bold mb-12">Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: "Integrity First", desc: "We operate with absolute transparency and honesty in all our dealings." },
              { icon: Heart, title: "Customer Obsession", desc: "Our partners' success is our success. We go the extra mile for them." },
              { icon: Rocket, title: "Innovation", desc: "We constantly challenge the status quo to find better ways of doing things." },
              { icon: Zap, title: "Speed & Agility", desc: "In healthcare, time matters. We move fast and adapt faster." },
              { icon: CheckCircle2, title: "Reliability", desc: "We deliver on our promises, every single time, without exception." },
              { icon: Handshake, title: "Partnership", desc: "Building long-term relationships and growing together in the healthcare ecosystem." },
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all border border-border group"
              >
                <div className="flex justify-center mb-3 text-primary group-hover:scale-110 transition-transform">
                  <value.icon size={24} />
                </div>
                <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Story</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Our Journey</h2>
            <p className="text-muted-foreground text-base">From a vision to transform healthcare logistics to becoming India's leading pharmaceutical supply chain platform.</p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary/20 via-primary/40 to-primary/20 hidden md:block" />

            <div className="space-y-8">
              {[
                {
                  year: "2019",
                  title: "The Beginning",
                  description: "Zero Meds was founded with a mission to bridge the gap in pharmaceutical distribution, starting with a small team and big dreams.",
                  icon: Rocket
                },
                {
                  year: "2020",
                  title: "First Milestone",
                  description: "Reached 1,000 active partners and expanded operations to 50 cities across India, establishing our hyperlocal delivery network.",
                  icon: Map
                },
                {
                  year: "2021",
                  title: "Technology Innovation",
                  description: "Launched our AI-powered platform with real-time tracking, automated inventory management, and predictive analytics.",
                  icon: TrendingUp
                },
                {
                  year: "2022",
                  title: "Rapid Expansion",
                  description: "Crossed 10,000 partners and expanded to 500+ cities. Introduced embedded credit and D2B marketing solutions.",
                  icon: BarChart3
                },
                {
                  year: "2023",
                  title: "Market Leadership",
                  description: "Became the largest B2B pharmaceutical logistics platform in India with 50,000+ partners and 1,500+ cities coverage.",
                  icon: Award
                },
                {
                  year: "2024",
                  title: "Future Forward",
                  description: "Continuing to innovate with blockchain traceability, IoT integration, and expanding to international markets.",
                  icon: Star
                }
              ].map((milestone, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className={`relative flex flex-col md:flex-row items-center gap-6 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-border hover:shadow-xl transition-all">
                      <div className="flex items-center gap-3 mb-3 md:justify-end md:flex-row-reverse">
                        <div className="bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center text-primary">
                          <milestone.icon size={20} />
                        </div>
                        <span className="text-xl font-bold text-primary">{milestone.year}</span>
                      </div>
                      <h3 className="text-xl font-display font-bold mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-primary rounded-full border-2 border-white shadow-lg hidden md:block z-10" />
                  
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">By The Numbers</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Our Impact</h2>
            <p className="text-muted-foreground text-base">Numbers that reflect our commitment to transforming pharmaceutical logistics.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, value: "65,000+", label: "Active Partners", color: "text-blue-600" },
              { icon: Map, value: "1,500+", label: "Cities Covered", color: "text-green-600" },
              { icon: Package, value: "50,000+", label: "Products Available", color: "text-purple-600" },
              { icon: TrendingUp, value: "1.2M+", label: "Monthly Deliveries", color: "text-orange-600" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-xl border border-border text-center hover:shadow-xl transition-all group"
              >
                <div className={`bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors ${stat.color}`}>
                  <stat.icon size={24} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-3xl font-display font-bold text-accent mb-1">
                  <AnimatedCounter value={stat.value} duration={2000} />
                </h3>
                <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Preview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Leadership</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Meet Our Leadership Team</h2>
            <p className="text-muted-foreground text-base">Experienced leaders driving innovation in pharmaceutical logistics.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              {
                name: "Rajesh Kumar",
                role: "Chief Executive Officer",
                bio: "20+ years in pharma supply chain, ex-leader at major pharmaceutical companies."
              },
              {
                name: "Sarah Williams",
                role: "Chief Technology Officer",
                bio: "Tech visionary who built scalable logistics platforms for e-commerce giants."
              },
              {
                name: "Amit Patel",
                role: "Head of Operations",
                bio: "Operations expert specializing in last-mile delivery networks in rural India."
              }
            ].map((leader, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 p-6 rounded-xl border border-border text-center hover:shadow-lg transition-all"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users size={32} className="text-primary" />
                </div>
                <h3 className="text-lg font-display font-bold text-accent mb-1">{leader.name}</h3>
                <p className="text-primary text-sm font-medium mb-2">{leader.role}</p>
                <p className="text-muted-foreground text-xs">{leader.bio}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Awards & Recognition Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Recognition</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Awards & Recognition</h2>
            <p className="text-muted-foreground text-base">Our commitment to excellence has been recognized by industry leaders.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                className="bg-white p-6 rounded-xl border border-border hover:shadow-xl transition-all text-center group"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                  <Award size={24} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-base font-bold text-accent mb-1">{award.title}</h3>
                <p className="text-xs text-muted-foreground">{award.org}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-green-500/10" />
        <div className="max-w-4xl mx-auto container-padding text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Join Us on Our Mission</h2>
          <p className="text-base md:text-lg text-white/80 mb-8 max-w-2xl mx-auto">Be part of the transformation in pharmaceutical logistics. Partner with Zero Meds today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="default" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-3 text-base shadow-lg shadow-primary/20">
                Get in Touch
              </Button>
            </Link>
            <Link href="/careers">
              <Button size="default" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-3 text-base">
                View Careers
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
