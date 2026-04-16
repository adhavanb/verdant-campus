import ScrollReveal from "./ScrollReveal";
import { BookOpen, Users, Award, Leaf } from "lucide-react";

const stats = [
  { icon: BookOpen, value: "25+", label: "Programs" },
  { icon: Users, value: "5000+", label: "Students" },
  { icon: Award, value: "50+", label: "Awards" },
  { icon: Leaf, value: "100+", label: "Acres Campus" },
];

const WelcomeSection = () => (
  <section className="py-24 relative overflow-hidden" style={{ background: "var(--gradient-section)" }}>
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <ScrollReveal direction="left">
          <p className="text-accent font-heading font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Welcome to Our Institution
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-foreground mb-6 leading-tight">
            Nurturing Excellence in{" "}
            <span className="text-gradient-green">Agricultural Sciences</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            JKKMCAS is a premier institution dedicated to advancing agricultural education and research.
            Our commitment to academic excellence, innovative research, and holistic development prepares
            students for leadership roles in agriculture and allied sciences.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            With state-of-the-art facilities, experienced faculty, and strong industry partnerships,
            we provide an unparalleled learning experience that blends traditional wisdom with modern
            scientific approaches.
          </p>
          <a href="#academics" className="btn-primary-glow inline-block">
            Learn More
          </a>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <div className="grid grid-cols-2 gap-5">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`card-premium p-8 text-center ${i === 1 ? "mt-8" : ""} ${i === 2 ? "-mt-4" : ""}`}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <stat.icon className="w-7 h-7 text-secondary" />
                </div>
                <div className="font-heading font-bold text-3xl text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default WelcomeSection;
