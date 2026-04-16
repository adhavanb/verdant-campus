import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { Calendar, ArrowRight } from "lucide-react";

const newsItems = [
  {
    title: "Annual Agricultural Research Symposium 2025",
    date: "March 20, 2025",
    description: "Join leading researchers and scientists for our annual symposium on sustainable agriculture practices.",
    category: "Event",
  },
  {
    title: "New Biotechnology Lab Inaugurated",
    date: "February 15, 2025",
    description: "State-of-the-art biotechnology research laboratory equipped with advanced gene-editing facilities.",
    category: "News",
  },
  {
    title: "Campus Placement: 95% Students Placed",
    date: "January 28, 2025",
    description: "Record-breaking placement season with top agri-tech companies visiting our campus.",
    category: "Achievement",
  },
  {
    title: "International Collaboration with Netherlands",
    date: "January 10, 2025",
    description: "MOU signed with Wageningen University for joint research on precision agriculture.",
    category: "News",
  },
];

const categoryColors: Record<string, string> = {
  Event: "bg-secondary/10 text-secondary",
  News: "bg-accent/20 text-accent-foreground",
  Achievement: "bg-deep-green/10 text-deep-green",
};

const NewsSection = () => (
  <section id="news" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-accent font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Stay Updated
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-foreground">
            News & <span className="text-gradient-green">Events</span>
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {newsItems.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="card-premium p-6 h-full flex flex-col hover-glow-green cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[item.category]}`}>
                  {item.category}
                </span>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {item.date}
                </div>
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-3 leading-snug">{item.title}</h3>
              <p className="text-sm text-muted-foreground flex-1 mb-4">{item.description}</p>
              <div className="flex items-center gap-1 text-sm text-secondary font-medium group">
                Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default NewsSection;
