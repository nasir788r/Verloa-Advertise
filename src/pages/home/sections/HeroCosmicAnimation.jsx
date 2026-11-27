import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

/**
 * HeroCosmicAnimation
 * 100% Organic Cosmic Nebula & Sparkling Star Dust.
 * Completely free of geometric circles, rings, or artificial UI.
 * Perfectly mirrors the organic smoke, glowing embers, and glittering
 * star dust of the background image (hero-dark-bg.jpg).
 */
const HeroCosmicAnimation = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    // Color palette matching the golden-orange star dust in hero-dark-bg.jpg
    const starColors = [
      { r: 255, g: 236, b: 179 }, // Pale Golden Starlight
      { r: 254, g: 215, b: 170 }, // Radiant Warm White
      { r: 251, g: 191, b: 36 },  // Golden Yellow
      { r: 245, g: 158, b: 11 },  // Warm Amber
      { r: 255, g: 107, b: 0 },   // Deep Fire Orange
    ];

    // Generate dense organic star dust particles (scattered naturally like a galaxy cloud)
    const STAR_COUNT = 110;
    const stars = Array.from({ length: STAR_COUNT }, (_, index) => {
      const color = starColors[Math.floor(Math.random() * starColors.length)];
      // 10% of stars have a 4-point cross flare (sparkle ✨)
      const hasFlare = index % 9 === 0;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        baseRadius: Math.random() * 1.8 + 0.6,
        color,
        hasFlare,
        flareSize: Math.random() * 8 + 5,
        twinkleSpeed: Math.random() * 0.04 + 0.015,
        twinkleOffset: Math.random() * Math.PI * 2,
        speedY: Math.random() * 0.35 + 0.12,
        driftSpeedX: (Math.random() - 0.45) * 0.25,
        waveFrequency: Math.random() * 0.02 + 0.01,
      };
    });

    let time = 0;

    const render = () => {
      time += 0.025;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Smooth organic drift along the cosmic nebula stream
        s.y -= s.speedY;
        s.x += s.driftSpeedX + Math.sin(time + s.twinkleOffset) * 0.2;

        // Wrap around canvas smoothly
        if (s.y < -15) {
          s.y = height + 15;
          s.x = Math.random() * width;
        }
        if (s.x < -15) s.x = width + 15;
        if (s.x > width + 15) s.x = -15;

        // Realistic organic twinkle oscillation
        const twinkle = Math.sin(time * 2 + s.twinkleOffset);
        const alpha = Math.max(0.15, Math.min(0.95, 0.55 + twinkle * 0.4));
        const currentRadius = Math.max(0.4, s.baseRadius * (0.85 + twinkle * 0.25));

        ctx.save();

        // 1. Draw glowing star particle
        ctx.beginPath();
        ctx.arc(s.x, s.y, currentRadius, 0, Math.PI * 2);
        ctx.shadowColor = `rgba(${s.color.r}, ${s.color.g}, ${s.color.b}, 0.9)`;
        ctx.shadowBlur = s.baseRadius > 1.4 ? 12 : 6;
        ctx.fillStyle = `rgba(${s.color.r}, ${s.color.g}, ${s.color.b}, ${alpha})`;
        ctx.fill();

        // 2. Draw 4-point diamond starlight flare (✨) for landmark stars
        if (s.hasFlare && alpha > 0.45) {
          const flareLen = s.flareSize * (alpha * 0.85);
          ctx.strokeStyle = `rgba(${s.color.r}, ${s.color.g}, ${s.color.b}, ${alpha * 0.7})`;
          ctx.lineWidth = 0.8;

          // Horizontal star spike
          ctx.beginPath();
          ctx.moveTo(s.x - flareLen, s.y);
          ctx.lineTo(s.x + flareLen, s.y);
          ctx.stroke();

          // Vertical star spike
          ctx.beginPath();
          ctx.moveTo(s.x, s.y - flareLen);
          ctx.lineTo(s.x, s.y + flareLen);
          ctx.stroke();

          // Delicate diamond center glint
          ctx.beginPath();
          ctx.arc(s.x, s.y, currentRadius * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] flex items-center justify-center select-none overflow-visible pointer-events-none">
      {/* 1. Organic Flowing Nebula Smoke Cloud 1 (Deep Amber / Fire Dust) */}
      <motion.div
        animate={{
          scale: [1, 1.25, 0.95, 1],
          opacity: [0.35, 0.65, 0.4, 0.35],
          x: [-15, 20, -10, -15],
          y: [10, -15, 15, 10],
          rotate: [0, 8, -6, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full bg-gradient-to-tr from-[#ff6b00]/30 via-[#f59e0b]/25 to-transparent blur-[70px] mix-blend-screen"
      />

      {/* 2. Organic Flowing Nebula Smoke Cloud 2 (Warm Golden Shimmer Wave) */}
      <motion.div
        animate={{
          scale: [1.1, 0.9, 1.2, 1.1],
          opacity: [0.4, 0.7, 0.35, 0.4],
          x: [20, -25, 15, 20],
          y: [-15, 20, -10, -15],
          rotate: [-4, 6, -8, -4],
        }}
        transition={{
          duration: 19,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
        className="absolute w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] rounded-full bg-gradient-to-bl from-[#fbbf24]/25 via-[#ff6b00]/20 to-transparent blur-[60px] mix-blend-screen"
      />

      {/* 3. Deep Galactic Core Radiance (Soft Glowing Nebula Heart) */}
      <motion.div
        animate={{
          scale: [0.95, 1.15, 0.95],
          opacity: [0.5, 0.85, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] rounded-full bg-gradient-to-r from-orange-500/35 to-amber-300/30 blur-[50px] mix-blend-screen"
      />

      {/* 4. Dense Sparkling Star Dust & Cross-Flare Canvas */}
      <canvas
        ref={canvasRef}
        className="relative z-10 w-full h-full mix-blend-screen"
      />
    </div>
  );
};

export default HeroCosmicAnimation;
