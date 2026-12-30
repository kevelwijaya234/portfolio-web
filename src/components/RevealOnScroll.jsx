import { useEffect, useRef, useState } from "react";

function prefersReducedMotionOrNoObserver() {
  if (typeof window === "undefined") return true;
  if (!("IntersectionObserver" in window)) return true;
  return Boolean(
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Lightweight scroll-reveal wrapper using IntersectionObserver and CSS transitions.
 * Respects `prefers-reduced-motion` and keeps child hover transitions free of stagger delays.
 */
export default function RevealOnScroll({
  children,
  delay = 0,
  duration = 500,
  className = "",
  as: Component = "div",
  threshold = 0.12,
  rootMargin = "0px 0px -32px 0px",
  triggerOnce = true,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(prefersReducedMotionOrNoObserver);

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (triggerOnce) {
              observer.unobserve(entry.target);
            }
          } else if (!triggerOnce) {
            setIsVisible(false);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [isVisible, threshold, rootMargin, triggerOnce]);

  return (
    <Component
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: isVisible ? `${delay}ms` : "0ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={[
        "transition-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Component>
  );
}
