import { useEffect, useRef } from "react";

export default function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("animate-fade-up");
        }
      },
      { threshold: 0.2 }
    );

    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return ref;
}
