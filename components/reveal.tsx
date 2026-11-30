"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface RevealProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  children: React.ReactNode;
  /** Stagger in milliseconds. */
  delay?: number;
  as?: "div" | "li" | "section" | "article";
}

/**
 * Lightweight scroll-in animation using IntersectionObserver.
 *
 * Visibility is toggled by adding a `.is-visible` class directly on the DOM
 * node — no React state, no re-render, and it degrades gracefully:
 *  • `prefers-reduced-motion` → shown immediately
 *  • JavaScript disabled → the `<noscript>` rule in the root layout shows it
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  style,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      node.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const setNode = (node: HTMLElement | null) => {
    ref.current = node;
  };

  const revealProps = {
    ...props,
    style: { "--reveal-delay": `${delay}ms`, ...style } as React.CSSProperties,
    className: cn("reveal", className),
  };

  switch (as) {
    case "li":
      return (
        <li ref={setNode} {...revealProps}>
          {children}
        </li>
      );
    case "section":
      return (
        <section ref={setNode} {...revealProps}>
          {children}
        </section>
      );
    case "article":
      return (
        <article ref={setNode} {...revealProps}>
          {children}
        </article>
      );
    default:
      return (
        <div ref={setNode} {...revealProps}>
          {children}
        </div>
      );
  }
}
