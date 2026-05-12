import { ReactNode, forwardRef, useEffect, useRef, useImperativeHandle } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
  y?: number;
  delay?: number;
}

const SectionReveal = forwardRef<HTMLDivElement, Props>(
  ({ children, className, stagger = false, y = 60, delay = 0 }, ref) => {
    const innerRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => innerRef.current as HTMLDivElement);

    useEffect(() => {
      const el = innerRef.current;
      if (!el) return;

      const targets = stagger ? Array.from(el.children) : [el];

      const ctx = gsap.context(() => {
        if (targets.length > 0) {
          gsap.from(targets, {
          y,
          opacity: 0,
          scale: 0.98,
          duration: 1,
          delay,
          ease: "power3.out",
          stagger: stagger ? 0.12 : 0,
          clearProps: "all",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          });
        }
      }, el);

      return () => ctx.revert();
    }, [stagger, y, delay]);

    return (
      <div ref={innerRef} className={className}>
        {children}
      </div>
    );
  }
);

SectionReveal.displayName = "SectionReveal";

export default SectionReveal;
