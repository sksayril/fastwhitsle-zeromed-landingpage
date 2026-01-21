import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { Truck, ShoppingCart, TrendingUp, CreditCard, Layers, CheckCircle2, ArrowRight, Zap, ShieldCheck, Clock, BarChart3, Users, Database, Smartphone, Globe, Award, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      id: "procurement",
      title: "Smart Procurement",
      description: "AI-driven procurement platform connecting retailers directly with manufacturers for better margins and guaranteed availability.",
      icon: ShoppingCart,
      color: "bg-green-500",
      features: [
        "AI-powered demand forecasting",
        "Direct manufacturer connections",
        "Real-time pricing and availability",
        "Automated order management",
        "Bulk purchasing discounts"
      ],
      benefits: "Reduce procurement costs by up to 25% while ensuring product availability."
    },
    {
      id: "logistics",
      title: "Shared Logistics",
      description: "Hyperlocal delivery network optimizing last-mile delivery costs through shared fleet resources and smart routing.",
      icon: Truck,
      color: "bg-green-500",
      features: [
        "Hyperlocal delivery network",
        "Shared fleet optimization",
        "Smart route planning",
        "Real-time tracking",
        "Same-day delivery options"
      ],
      benefits: "Cut delivery costs by 30% and improve delivery times significantly."
    },
    {
      id: "marketing",
      title: "D2B Marketing",
      description: "Digital to Business marketing solutions helping brands reach thousands of retailers with targeted campaigns.",
      icon: TrendingUp,
      color: "bg-purple-500",
      features: [
        "Targeted retailer campaigns",
        "Brand visibility solutions",
        "Promotional management",
        "Performance analytics",
        "Multi-channel marketing"
      ],
      benefits: "Reach 50,000+ retailers with precision-targeted marketing campaigns."
    },
    {
      id: "credit",
      title: "Embedded Credit",
      description: "Seamless working capital solutions integrated into the procurement flow to help retailers manage cash flow.",
      icon: CreditCard,
      color: "bg-orange-500",
      features: [
        "Instant credit approval",
        "Flexible repayment options",
        "No collateral required",
        "Integrated payment solutions",
        "Credit limit management"
      ],
      benefits: "Access working capital instantly with flexible repayment terms."
    },
    {
      id: "allied",
      title: "Allied Services",
      description: "Value-added services including inventory management software, compliance support, and business analytics.",
      icon: Layers,
      color: "bg-pink-500",
      features: [
        "Inventory management software",
        "Regulatory compliance support",
        "Business analytics dashboard",
        "Tax documentation",
        "Training and support"
      ],
      benefits: "Streamline operations with comprehensive business management tools."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader 
        title="Our Services" 
        subtitle="Comprehensive solutions tailored for the modern pharmaceutical supply chain."
        image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80"
      />

      {/* Overview Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="mb-16">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-border overflow-hidden relative">
              <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
                <div>
                  <span className="text-primary font-bold tracking-wider uppercase text-sm">Complete Solution</span>
                  <h2 className="text-3xl font-display font-bold mb-6 mt-3">End-to-End Supply Chain Management</h2>
                  <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                    Our integrated platform handles every aspect of the pharmaceutical supply chain, from the factory floor to the pharmacy shelf. We combine physical infrastructure with digital intelligence to deliver seamless operations.
                  </p>
                  <ul className="space-y-3 mb-8">
                    {["Real-time Inventory Tracking", "Automated Reordering", "Cold Chain Compliance", "Digital Documentation", "Multi-channel Integration"].map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 font-medium">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-muted-foreground">{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact">
                    <Button className="rounded-full px-8">
                      Get Started <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-green-500/20 rounded-2xl blur-2xl" />
                  <img 
                    src="/images/supply-chain.png" 
                    alt="Supply Chain" 
                    className="relative rounded-xl shadow-lg w-full"
                    onError={(e) => e.currentTarget.src = "https://images.unsplash.com/photo-1616401784845-180886ba9ebd?w=800&q=80"}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Services</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Comprehensive Solutions for Your Business</h2>
            <p className="text-muted-foreground text-base">Choose from our suite of professional services designed to optimize your pharmaceutical operations.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-border/50 overflow-hidden group-hover:border-primary/30">
                  <div className={`h-1 w-full ${service.color}`} />
                  <CardHeader className="pb-4">
                    <div className={`w-12 h-12 rounded-xl ${service.color}/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-all duration-300`}>
                      <service.icon className={`w-6 h-6 ${service.color.replace('bg-', 'text-')} group-hover:text-white transition-colors`} />
                    </div>
                    <CardTitle className="text-lg font-bold mb-2">{service.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-primary mb-3">Key Features:</p>
                      <ul className="space-y-2">
                        {service.features.slice(0, 3).map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <p className="text-xs font-medium text-primary">{service.benefits}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Service Details</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">How Our Services Work</h2>
            <p className="text-muted-foreground text-base">Detailed breakdown of each service and how it benefits your business.</p>
          </div>

          <div className="space-y-12">
            {services.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`grid lg:grid-cols-2 gap-8 items-center ${idx % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
              >
                <div className={idx % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="bg-white p-8 rounded-2xl shadow-lg border border-border">
                    <div className={`w-14 h-14 rounded-xl ${service.color}/10 flex items-center justify-center mb-6`}>
                      <service.icon className={`w-7 h-7 ${service.color.replace('bg-', 'text-')}`} />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                    <div className="mb-6">
                      <h4 className="font-bold text-accent mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
                      <p className="text-sm font-medium text-primary">{service.benefits}</p>
                    </div>
                  </div>
                </div>
                <div className={idx % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  {service.id === "procurement" ? (
                    <div className="relative w-full flex items-center justify-center">
                      <div className="w-full aspect-[4/3] rounded-xl overflow-hidden">
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        >
                          <source src="/smaryrequirement1.mp4" type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    </div>
                  ) : service.id === "logistics" ? (
                    <div className="relative w-full flex items-center justify-center">
                      <div className="w-full aspect-[4/3] rounded-xl overflow-hidden">
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        >
                          <source src="/sharedlogistics.mp4" type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    </div>
                  ) : service.id === "marketing" ? (
                    <div className="relative w-full flex items-center justify-center">
                      <div className="w-full aspect-[4/3] rounded-xl overflow-hidden">
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        >
                          <source src="/d2bmarketing.mp4" type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    </div>
                  ) : service.id === "credit" ? (
                    <div className="relative w-full flex items-center justify-center">
                      <div className="w-full aspect-[4/3] rounded-xl overflow-hidden">
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        >
                          <source src="/embedededcridt.mp4" type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-gradient-to-br from-primary/10 to-green-500/10 p-8 rounded-2xl border border-primary/20 h-full flex items-center justify-center">
                      <div className="text-center">
                        <service.icon className={`w-24 h-24 ${service.color.replace('bg-', 'text-')} mx-auto mb-4 opacity-50`} />
                        <p className="text-muted-foreground text-sm">Visual representation</p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Benefits of Our Services</h2>
            <p className="text-muted-foreground text-base">Experience the advantages of partnering with Zero Meds.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: "Fast Implementation", desc: "Get started in days, not months" },
              { icon: ShieldCheck, title: "Secure & Compliant", desc: "100% regulatory compliance" },
              { icon: Clock, title: "24/7 Support", desc: "Round-the-clock assistance" },
              { icon: BarChart3, title: "Data-Driven", desc: "Real-time analytics and insights" }
            ].map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 p-6 rounded-xl border border-border text-center hover:shadow-lg transition-all group"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                  <benefit.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-accent mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Use Cases</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Perfect For</h2>
            <p className="text-muted-foreground text-base">Our services are designed for various business types and sizes.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Retail Pharmacies",
                desc: "Streamline procurement and reduce inventory costs",
                icon: ShoppingCart,
                stats: "45,000+ pharmacies"
              },
              {
                title: "Distributors",
                desc: "Expand reach and optimize logistics operations",
                icon: Truck,
                stats: "8,500+ distributors"
              },
              {
                title: "Hospital Chains",
                desc: "Ensure supply chain reliability and compliance",
                icon: Users,
                stats: "2,500+ hospitals"
              }
            ].map((useCase, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-border hover:shadow-xl transition-all"
              >
                <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <useCase.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-display font-bold mb-2">{useCase.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{useCase.desc}</p>
                <p className="text-primary font-semibold text-sm">{useCase.stats}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-green-500/10" />
        <div className="max-w-4xl mx-auto container-padding text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Ready to Transform Your Operations?</h2>
          <p className="text-base md:text-lg text-white/80 mb-8 max-w-2xl mx-auto">Get started with Zero Meds services today and experience the difference.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-3 text-base shadow-lg shadow-primary/20">
                Contact Sales
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-3 text-base">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
