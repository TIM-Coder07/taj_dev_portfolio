"use client";

import { useEffect } from "react";

/** Lightweight scroll-reveal observer; no animation library required. */
export default function MotionEffects() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal-on-scroll").forEach((element) => element.classList.add("is-visible"));
      return () => root.classList.remove("motion-ready");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    const observeRevealElements = (node) => {
      if (node instanceof Element && node.matches(".reveal-on-scroll")) observer.observe(node);
      if (node.querySelectorAll) node.querySelectorAll(".reveal-on-scroll").forEach((element) => observer.observe(element));
    };
    observeRevealElements(document);

    // Next.js can replace page content without remounting the root layout.
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(observeRevealElements));
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      root.classList.remove("motion-ready");
    };
  }, []);

  return null;
}
