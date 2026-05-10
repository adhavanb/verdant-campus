import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { API_BASE_URL, getFullUrl } from "@/config";

gsap.registerPlugin(ScrollTrigger);

export interface PageHeroProps {
  slug?: string; // New prop for dynamic fetching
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

  // Fetch dynamic hero data if slug is provided
  useEffect(() => {
    if (slug) {
      fetch(`${API_BASE_URL}/hero_api.php?slug=${slug}`)
        .then(res => res.json())
        .then(d => { if (d && d.title) setData(d); })
        .catch(() => {});
    }
  }, [slug]);

  // Use dynamic data if available, otherwise use props
  const title = data?.title || propTitle;
  const subtitle = data?.subtitle || propSubtitle;
  const image = data?.image_url ? getFullUrl(data.image_url) : propImage;
  const eyebrow = data?.eyebrow || propEyebrow;

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      // Image parallax + scale
      gsap.to(imgRef.current, {
        scale: 1.18,
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Background depth layers (different speeds)
      gsap.to(bgLayer1.current, {
        yPercent: 25,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to(bgLayer2.current, {
        yPercent: 60,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.8 },
      });

      // Content entry
      const items = contentRef.current?.querySelectorAll<HTMLElement>("[data-hero-item]") ?? [];
      gsap.from(items, {
        x: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.15,
      });
    }, root);

    return () => ctx.revert();
  }, [data]); // Re-run animation when data arrives

  return (
    <section
      ref={root}
      className="relative overflow-hidden min-h-[92vh] flex items-center bg-agri-deep"
    >
      {/* Depth layers */}
      <div
        ref={bgLayer1}
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(60% 60% at 20% 30%, hsl(var(--agri-leaf) / 0.35), transparent 60%)",
        }}
        aria-hidden
      />
      <div
        ref={bgLayer2}
        className="absolute -top-32 -right-32 w-[60vw] h-[60vw] rounded-full opacity-20 blur-3xl"
        style={{ background: "hsl(var(--agri-yellow) / 0.5)" }}
        aria-hidden
      />

      <div className="relative z-10 container mx-auto px-6 lg:px-10 py-28 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Image side */}
        <div className="lg:col-span-7 relative order-2 lg:order-1">
          <div
            className="relative overflow-hidden shadow-2xl"
            style={{
              borderRadius: "42% 58% 38% 62% / 50% 42% 58% 50%",
              aspectRatio: "4 / 3",
            }}
          >
            {image && (
              <img
                ref={imgRef}
                src={image}
                alt={title}
                width={1600}
                height={1200}
                className="w-full h-full object-cover will-change-transform"
                style={{ transform: "scale(1.05)" }}
              />
            )}
            {/* Soft green-to-transparent overlay */}
            <div
              className="absolute inset-0 mix-blend-multiply"
              style={{
                background:
                  "linear-gradient(135deg, hsl(var(--agri-deep) / 0.55), transparent 55%)",
              }}
            />
          </div>

          {/* Decorative leaf accent */}
          <div
            className="hidden lg:block absolute -bottom-6 -left-6 w-28 h-28 rounded-full"
            style={{
              background:
                "linear-gradient(135deg, hsl(var(--agri-yellow)), hsl(var(--agri-leaf)))",
              boxShadow: "0 20px 60px hsl(var(--agri-leaf) / 0.4)",
            }}
            aria-hidden
          />
        </div>

        {/* Content side */}
        <div ref={contentRef} className="lg:col-span-5 text-white order-1 lg:order-2">
          {eyebrow && (
            <p
              data-hero-item
              className="text-xs tracking-[0.35em] uppercase font-semibold mb-5 text-agri-yellow"
            >
              {eyebrow}
            </p>
          )}
          <h1
            data-hero-item
            className="font-heading font-black text-xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] mb-5 text-white"
          >
            {title}
          </h1>
          <p
            data-hero-item
            className="text-sm sm:text-base md:text-lg lg:text-xl text-white/75 max-w-xl mb-8 leading-relaxed"
          >
            {subtitle}
          </p>

          {quickLinks.length > 0 && (
            <ul data-hero-item className="space-y-2 border-l border-white/20 pl-5">
              {quickLinks.map((q) => (
                <li key={q.label}>
                  {q.href.startsWith("/") || q.href.startsWith("http") ? (
                    <Link
                      to={q.href}
                      className="group inline-flex items-center gap-2 text-base text-white/80 hover:text-agri-yellow transition-colors duration-300"
                    >
                      <span className="underline-hover">{q.label}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  ) : (
                    <a
                      href={q.href}
                      className="group inline-flex items-center gap-2 text-base text-white/80 hover:text-agri-yellow transition-colors duration-300"
                    >
                      <span className="underline-hover">{q.label}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Organic curved divider at bottom */}
      <svg
        className="absolute bottom-0 left-0 w-full h-20 lg:h-28 text-background"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden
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
