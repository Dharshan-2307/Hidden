"use client";
/* ═══════════════════════════════════════════════════════════════════════
   PhotoBooth — ISTE Gallery Hero Facade
   ─────────────────────────────────────────────────────────────────────
   Hero facade → scroll into the Polaroid Memory Wall below
   ═══════════════════════════════════════════════════════════════════════ */

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TOTAL_EVENTS,
  TOTAL_PHOTOS,
} from "@/lib/data/gallery-data";
import "./PhotoBooth.css";

function playCameraShutterSound() {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    // Mirror slap / mechanical pre-click
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(800, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.04);
    gain1.gain.setValueAtTime(0.25, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.04);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 0.05);

    // Mechanical shutter curtain snap
    setTimeout(() => {
      try {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(650, ctx.currentTime);
        osc2.frequency.exponentialRampToValueAtTime(70, ctx.currentTime + 0.06);
        gain2.gain.setValueAtTime(0.35, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.06);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(ctx.currentTime);
        osc2.stop(ctx.currentTime + 0.07);
      } catch {}
    }, 60);
  } catch {}
}

export default function PhotoBooth() {
  /* ── State ─────────────────────────────────────────────────── */
  const [lightingMode, setLightingMode] = useState<"daylight" | "night">("daylight");
  const [isEntering, setIsEntering] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);

  const isDaylight = lightingMode === "daylight";
  const heroImgSrc = isDaylight
    ? "/booth-city-street-daylight.jpg"
    : "/booth-city-street.jpg";

  /* ── Enter Booth → Scroll to Polaroid Wall ─────────────────── */
  const handleEnterBooth = useCallback(() => {
    playCameraShutterSound();
    setIsEntering(true);
    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 380);

    setTimeout(() => {
      const polaroidWall = document.getElementById("polaroid-wall");
      if (polaroidWall) {
        polaroidWall.scrollIntoView({ behavior: "smooth" });
      }
      setTimeout(() => {
        setIsEntering(false);
      }, 800);
    }, 260);
  }, []);

  /* ════════════════════════════════════════════════════════════ */
  /*                       R E N D E R                          */
  /* ════════════════════════════════════════════════════════════ */
  return (
    <div
      className={`pb-root ${isDaylight ? "is-daylight" : "is-night"}`}
      style={{ "--mode-accent": "#00f0ff" } as React.CSSProperties}
    >
      {/* ═══════════════ HERO / VINTAGE PHOTO BOOTH (FULL SCREEN) ═══════════════ */}
      <section className="pb-hero pb-street-hero">
        {/* Full Screen Stage Scene — Photo Booth on Parisian Street */}
        <div
          className={`pb-scene-viewport ${isEntering ? "is-entering" : ""} ${isDaylight ? "is-daylight" : "is-night"}`}
          onClick={() => handleEnterBooth()}
          role="button"
          tabIndex={0}
          aria-label="Explore ISTE Photo Booth Archive"
        >
          {/* Cover Stage Container: Preserves 16:9 aspect coordinates over the full screen */}
          <div className="pb-scene-stage-full">
            <img
              src={heroImgSrc}
              alt="ISTE Vintage Photo Booth standing on a Parisian street"
              className="pb-scene-img"
              draggable={false}
            />

            {/* Sunbeam Lens Flare in Daylight */}
            {isDaylight && <div className="pb-scene-sunbeam" aria-hidden="true" />}

            {/* Natural Vignette */}
            <div className="pb-scene-vignette" />

            {/* Realistic Sign Flicker / Daylight Glint on 'ISTE Photobooth' Sign */}
            <div className="pb-scene-sign-glow" aria-hidden="true" />

            {/* Warm Volumetric Ceiling Light / Daylight Spilling from Booth Doorway */}
            <div className="pb-scene-door-glow" aria-hidden="true" />

            {/* Velvet Curtain Sway Sheen */}
            <div className="pb-scene-curtain-sway" aria-hidden="true" />

            {/* Subtle Doorway Hover Glow */}
            <div className="pb-scene-hover-glow" aria-hidden="true" />
          </div>
        </div>

        {/* Ambient Warm Spotlight Glow */}
        <div className="pb-hero-ambient-glow" />

        {/* Atmospheric Drifting Ground Fog */}
        <div className="pb-alley-fog pb-fog-1" aria-hidden="true" />
        <div className="pb-alley-fog pb-fog-2" aria-hidden="true" />

        {/* Film grain overlay */}
        <div className="pb-hero-grain" />

        {/* Floating Atmospheric Dust Motes */}
        <div className="pb-dust-field" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} className={`pb-dust-mote pb-dust-${i % 6}`} />
          ))}
        </div>

        {/* Studio Viewfinder HUD */}
        <div className="pb-viewfinder-hud">
          <div className="pb-vf-corner pb-vf-tl">┌</div>
          <div className="pb-vf-corner pb-vf-tr">┐</div>
          <div className="pb-vf-corner pb-vf-bl">└</div>
          <div className="pb-vf-corner pb-vf-br">┘</div>
          <div className="pb-vf-top-info">
            <span className="pb-vf-badge">
              {isDaylight ? "☀️ DAYLIGHT ARCHIVE" : "● LIVE ARCHIVE"}
            </span>

            {/* Daylight / Night Light Mode Switcher */}
            <div className="pb-lighting-toggle-wrap">
              <button
                type="button"
                className="pb-lighting-toggle"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightingMode((m) => (m === "daylight" ? "night" : "daylight"));
                }}
                aria-label="Toggle Daylight or Night light mode"
              >
                <span className={`pb-toggle-opt ${isDaylight ? "active" : ""}`}>
                  ☀️ Daylight
                </span>
                <span className="pb-toggle-bar">/</span>
                <span className={`pb-toggle-opt ${!isDaylight ? "active" : ""}`}>
                  🌙 Night
                </span>
              </button>
            </div>

            <span className="pb-vf-spec">
              {isDaylight
                ? "NATURAL SUNLIGHT · 5600K · 35MM"
                : "ISO 400 · TUNGSTEN · 35MM · EXP #04"}
            </span>
          </div>
        </div>

        {/* Interactive Action Bar below the booth — ONLY Call to Action */}
        <div className="pb-hero-action-bar">
          <button
            type="button"
            className="pb-hero-enter-btn"
            onClick={() => handleEnterBooth()}
          >
            <span className="pb-btn-icon">🎞️</span>
            <span className="pb-btn-text">EXPLORE PHOTO ARCHIVE</span>
            <span className="pb-btn-arrow">↓</span>
          </button>
          <div className="pb-hero-stats-hint">
            <span>✦ {TOTAL_EVENTS} ARCHIVED EVENTS</span>
            <span>·</span>
            <span>{TOTAL_PHOTOS}+ EXPOSURES</span>
          </div>
        </div>

        {/* Camera Flash Overlay */}
        <AnimatePresence>
          {isFlashing && (
            <motion.div
              className="pb-camera-flash"
              initial={{ opacity: 0.95 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
