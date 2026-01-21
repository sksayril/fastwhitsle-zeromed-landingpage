import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { MapPin, Clock, Briefcase, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const jobs = [
  {
    id: "1",
    title: "Senior Backend Engineer",
    department: "Engineering",
    location: "Hyderabad / Remote",
    type: "Full-time",
    description: "Build robust APIs and microservices to power our logistics platform."
  },
  {
    id: "2",
    title: "Operations Manager",
    department: "Operations",
    location: "Bangalore",
    type: "Full-time",
    description: "Oversee city-wide logistics operations and optimize fleet performance."
  },
  {
    id: "3",
    title: "Product Designer",
    department: "Design",
    location: "Hyderabad",
    type: "Full-time",
    description: "Craft intuitive user experiences for our retailer and distributor apps."
  },
  {
    id: "4",
    title: "Business Development Executive",
    department: "Sales",
    location: "Mumbai",
    type: "Full-time",
    description: "Expand our partner network and drive adoption in new territories."
  }
];

export default function Careers() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader 
        title="Join Our Mission" 
        subtitle="Build your career with a company that's transforming healthcare logistics."
        image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80"
      />

      <section className="py-24">
        <div className="max-w-4xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Open Positions</h2>
            <p className="text-muted-foreground">We are always looking for talented individuals to join our growing team.</p>
          </div>

          <div className="space-y-6">
            {jobs.map((job, idx) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-border group cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-accent group-hover:text-primary transition-colors">{job.title}</h3>
                      <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">{job.department}</Badge>
                    </div>
                    <p className="text-muted-foreground mb-4">{job.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                      <span className="flex items-center gap-1"><Clock size={14} /> {job.type}</span>
                      <span className="flex items-center gap-1"><Briefcase size={14} /> 2-5 Years Exp</span>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <Button className="w-full md:w-auto rounded-full group-hover:translate-x-1 transition-transform">
                      Apply Now <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center bg-green-50 p-8 rounded-xl border border-green-100">
            <h3 className="text-xl font-bold text-accent mb-2">Don't see a perfect fit?</h3>
            <p className="text-muted-foreground mb-6">We're always looking for great talent. Send us your resume.</p>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full">
              Email Careers
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
