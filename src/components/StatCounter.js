import React, { useEffect, useRef, useState } from "react";

export default function StatCounter({ end, suffix = "", duration = 1800 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const target = Number(end) || 0;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(target);
      return;
    }

    let timer = null;
    let observer = null;

    const runAnimation = () => {
      if (hasAnimatedRef.current) {
        setCount(target);
        return;
      }
      hasAnimatedRef.current = true;
      let current = 0;
      const stepTime = 16;
      const increment = target / (duration / stepTime);

      timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          clearInterval(timer);
          setCount(target);
        } else {
          setCount(Math.floor(current));
        }
      }, stepTime);
    };

    if (ref.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            observer.disconnect();
            runAnimation();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(ref.current);
    } else {
      runAnimation();
    }

    return () => {
      if (timer) clearInterval(timer);
      if (observer) observer.disconnect();
    };
  }, [end, duration]);

  return (
    <b ref={ref}>
      {count.toLocaleString("en-US")}
      {suffix}
    </b>
  );
}
