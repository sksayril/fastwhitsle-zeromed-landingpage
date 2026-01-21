import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { Linkedin, Mail } from "lucide-react";

const teamMembers = [
  {
    id: "1",
    name: "Rajesh Kumar",
    role: "Chief Executive Officer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    bio: "Ex-Pharma leader with 20 years of experience in supply chain optimization."
  },
  {
    id: "2",
    name: "Sarah Williams",
    role: "Chief Technology Officer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    bio: "Tech visionary who built scalable logistics platforms for major e-commerce giants."
  },
  {
    id: "3",
    name: "Amit Patel",
    role: "Head of Operations",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    bio: "Operations expert specializing in last-mile delivery networks in rural India."
  },
  {
    id: "4",
    name: "Dr. Priya Sharma",
    role: "Head of Procurement",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    bio: "Pharmaceutical expert with deep relationships across manufacturing sectors."
  },
  {
    id: "5",
    name: "Vikram Singh",
    role: "Head of Sales",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    bio: "Driving growth and partnerships across metro and non-metro markets."
  },
  {
    id: "6",
    name: "Anita Desai",
    role: "Chief Financial Officer",
    image: "https://images.unsplash.com/photo-1598550874175-4d7112ee7f38?w=400&q=80",
    bio: "Strategic finance leader with a background in venture capital and startups."
  }
];

export default function Team() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader 
        title="Our Leadership" 
        subtitle="Meet the visionaries driving Zero Meds forward."
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80"
      />

      <section className="py-24">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
              >
                <div className="aspect-[4/5] overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center gap-4">
                    <button className="bg-white p-3 rounded-full text-primary hover:scale-110 transition-transform shadow-lg">
                      <Linkedin size={20} />
                    </button>
                    <button className="bg-white p-3 rounded-full text-primary hover:scale-110 transition-transform shadow-lg">
                      <Mail size={20} />
                    </button>
                  </div>
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-display font-bold text-accent">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
