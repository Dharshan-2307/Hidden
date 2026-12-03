"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./GalleryBridge.css";

export default function GalleryBridge() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const handleScrollDown = () => {
    const target = document.getElementById("polaroid-wall");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="gb-bridge" ref={ref} aria-label="Gallery transition">
      {/* Top fade from PhotoBooth dark */}
      <div className="gb-fade-top" aria-hidden="true" />

      {/* Film perforation strip */}
      <div className="gb-perforations" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="gb-perf-hole" />
        ))}
      </div>

      {/* Central content */}
      <div className="gb-content">
        <motion.div
          className="gb-label-row"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="gb-label-badge">📌 PINBOARD BELOW</span>
        </motion.div>

        <motion.h2
          className="gb-title"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Step Out of the Booth.
          <br />
          <span className="gb-title-accent">Onto the Memory Wall.</span>
        </motion.h2>

        <motion.p
          className="gb-subtitle"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          Every polaroid below was pinned by someone who was there.
          <br />
          Flip them over. Read the notes. Find your moment.
        </motion.p>

        <motion.button
          type="button"
          className="gb-scroll-btn"
          onClick={handleScrollDown}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="gb-scroll-icon">↓</span>
          <span>Explore the Pinboard</span>
        </motion.button>
      </div>

      {/* Film perforation strip (bottom) */}
      <div className="gb-perforations bottom" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="gb-perf-hole" />
        ))}
      </div>

      {/* Bottom fade into PolaroidWall dark */}
      <div className="gb-fade-bottom" aria-hidden="true" />
    </section>
  );
}
