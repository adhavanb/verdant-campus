import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { API_BASE_URL, getFullUrl } from "@/config";

gsap.registerPlugin(ScrollTrigger);

export interface PageHeroProps {
  slug?: string;
  title?: string;
  subtitle?: string;
  image?: string;
  eyebrow?: string;
  quickLinks?: { label: string; href: string }[];
}

const PageHero = ({ slug, title: propTitle, subtitle: propSubtitle, image: propImage, eyebrow: propEyebrow, quickLinks = [] }: PageHeroProps) => {
  const [data, setData] = useState<any>(null);
  
  const root = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgLayer1 = useRef<HTMLDivElement>(null);
  const bgLayer2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (slug) {
      fetch(`${API_BASE_URL}/hero_api.php?slug=${slug}`)
        .then(res => res.json())
        .then(d => { if (d && d.title) setData(d); })
        .catch(() => {});
    }
  }, [slug]);

  const title = data?.title || propTitle;
  const subtitle = data?.subtitle || propSubtitle;
  const image = data?.image_url ? getFullUrl(data.image_url) : propImage;
  const eyebrow = data?.eyebrow || propEyebrow;

  const isLeadership = slug === "leadership" || slug?.includes("message") || slug?.includes("story");

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.to(imgRef.current, {
          scale: 1.1,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      if (bgLayer1.current) {
        gsap.to(bgLayer1.current, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1 },
        });
      }

      const items = contentRef.current?.querySelectorAll<HTMLElement>("[data-hero-item]") ?? [];
      gsap.from(items, {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1,
      });
    }, root);

    return () => ctx.revert();
  }, [data]);

  return (
    <section
      ref={root}
      className="relative overflow-hidden min-h-[90vh] flex items-center bg-agri-deep"
    >
      {/* Background Depth */}
      <div ref={bgLayer1} className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_30%,#10b981_0%,transparent_50%)]" />
      
      <div className="relative z-10 container mx-auto px-6 lg:px-10 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Image Side - Maximized */}
        <div className="lg:col-span-7 relative order-2 lg:order-1">
          <div
            className="relative overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.4)] transition-all duration-700"
            style={{
              borderRadius: isLeadership ? "42% 58% 38% 62% / 50% 42% 58% 50%" : "48% 52% 44% 56% / 55% 45% 55% 45%",
              aspectRatio: isLeadership ? "1 / 1" : "4 / 3",
              background: "rgba(255,255,255,0.05)",
              maxWidth: "650px",
              margin: "0 auto"
            }}
          >
            {image && (
              <img
                ref={imgRef}
                src={image}
                alt={title}
                className="w-full h-full object-cover object-top"
              />
            )}
          </div>
          
          {/* Decorative Dot */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-agri-yellow/20 blur-3xl" />
        </div>

        {/* Content Side - Minimized Typography */}
        <div ref={contentRef} className="lg:col-span-5 text-white order-1 lg:order-2">
          {eyebrow && (
            <div data-hero-item className="flex items-center gap-3 mb-4">
               <div className="w-10 h-0.5 bg-agri-yellow" />
               <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase font-bold text-agri-yellow">
                 {eyebrow}
               </p>
            </div>
          )}
          
          <h1
            data-hero-item
            className="font-heading font-black text-3xl md:text-5xl lg:text-6xl leading-[1.1] mb-6 text-white"
          >
            {title}
          </h1>
          
          <p
            data-hero-item
            className="text-base md:text-lg text-white/70 max-w-xl mb-12 leading-relaxed"
          >
            {subtitle}
          </p>

          {quickLinks.length > 0 && (
            <div data-hero-item className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
              {quickLinks.map((q) => (
                <Link
                  key={q.label}
                  to={q.href}
                  className="group flex items-center gap-3 text-white/80 hover:text-agri-yellow transition-all"
                >
                  <div className="w-6 h-[1px] bg-white/20 group-hover:w-10 group-hover:bg-agri-yellow transition-all" />
                  <span className="text-sm font-bold uppercase tracking-wider">{q.label}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Wave Divider */}
      <svg
        className="absolute bottom-0 left-0 w-full h-24 text-background"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,80 C240,140 480,20 720,60 C960,100 1200,30 1440,70 L1440,120 L0,120 Z"
        />
      </svg>
    </section>
  );
};

export default PageHero;
