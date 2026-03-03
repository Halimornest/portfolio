"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Container from "@/components/layout/Container";
import MagneticButton from "@/components/ui/MagneticButton";
import Badge from "@/components/ui/Badge";
import GradientOrb from "@/components/ui/GradientOrb";
import CharReveal from "@/components/ui/CharReveal";
import {
  staggerContainer,
  heroHeadline,
  heroSubtext,
  heroImage,
  fadeInUp,
} from "@/lib/animations/variants";
import { siteConfig } from "@/lib/constants";

/* ============================================
   HERO SECTION — Premium Layered Design
   
   Layout: Left text / Right code visual
   Layers: Gradient orbs → noise → content
   Animation: Blur-reveal stagger, parallax depth
   ============================================ */

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle parallax for hero content
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* ── Layer 1: Deep background orbs ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <GradientOrb
          className="-left-50 top-[10%]"
          size={800}
          blur={150}
          opacity={0.04}
          color="var(--color-accent)"
          parallaxSpeed={0.15}
        />
        <GradientOrb
          className="-right-37.5 top-[40%]"
          size={600}
          blur={130}
          opacity={0.03}
          color="#4338CA"
          parallaxSpeed={-0.1}
        />
        <GradientOrb
          className="left-[30%] -bottom-25"
          size={500}
          blur={100}
          opacity={0.02}
          color="#7C3AED"
          parallaxSpeed={0.08}
        />
      </div>

      {/* ── Layer 2: Grid pattern subtle overlay ── */}
      <div
        className="absolute inset-0 z-1 opacity-[0.015]"
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(var(--color-border) 1px, transparent 1px),
                           linear-gradient(90deg, var(--color-border) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      {/* ── Layer 3: Radial vignette ── */}
      <div
        className="absolute inset-0 z-2"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, transparent 30%, var(--color-bg-primary) 100%)",
        }}
      />

      {/* ── Layer 4: Bottom divider gradient ── */}
      <div className="absolute bottom-0 left-0 right-0 z-3 h-32 bg-linear-to-t from-bg-primary to-transparent" />

      {/* ── Content Layer ── */}
      <motion.div style={{ opacity: opacityFade }} className="relative z-10 w-full">
        <Container>
          <div className="grid min-h-[85vh] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            {/* ── Left: Text Content ── */}
            <motion.div
              style={{ y: textY }}
              className="flex flex-col gap-7"
            >
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-7"
              >
                {/* Status badge — animated entrance */}
                <motion.div variants={fadeInUp}>
                  <Badge variant="accent">
                    <span className="relative mr-2 flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                    </span>
                    Open to opportunities
                  </Badge>
                </motion.div>

                {/* Premium headline with text reveal */}
                <motion.div variants={heroHeadline}>
                  <CharReveal
                    as="h1"
                    className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem] xl:text-6xl"
                    speed="normal"
                    animate
                    delay={0.3}
                  >
                    Engineering mindset.
                  </CharReveal>
                  <motion.div
                    initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
                  >
                    <span className="block text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem] xl:text-6xl">
                      <span className="bg-linear-to-r from-accent via-accent-hover to-[#a78bfa] bg-clip-text text-transparent">
                        Fullstack
                      </span>{" "}
                      Journey.
                    </span>
                  </motion.div>
                </motion.div>

                {/* Subtext with blur reveal */}
                <motion.p
                  variants={heroSubtext}
                  className="max-w-lg text-lg leading-relaxed text-text-secondary sm:text-xl sm:leading-relaxed"
                >
                  Process Engineering graduate transitioning into Fullstack Web Development — bringing structured thinking, problem-solving, and a system-driven approach to building modern web applications.
                </motion.p>

                {/* Accent line */}
                <motion.div
                  variants={fadeInUp}
                  className="h-px w-16 bg-linear-to-r from-accent to-transparent"
                />

                {/* CTA Buttons — Magnetic */}
                <motion.div
                  variants={fadeInUp}
                  className="flex flex-wrap gap-4 pt-1"
                >
                  <MagneticButton variant="primary" size="lg" href="#projects">
                    View My Work
                    <svg
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </MagneticButton>
                  <MagneticButton variant="secondary" size="lg" href="#contact">
                    Get in Touch
                  </MagneticButton>
                </motion.div>

                {/* Animated stats bar */}
                
              </motion.div>
            </motion.div>

            {/* ── Right: Visual / Code Terminal ── */}
            <motion.div
              variants={heroImage}
              initial="hidden"
              animate="visible"
              style={{ y: imageY }}
              className="relative hidden lg:flex items-center justify-center"
            >
              {/* Outer animated glow */}
              <motion.div
                className="absolute inset-0 rounded-3xl opacity-60"
                animate={{
                  boxShadow: [
                    "0 0 60px rgba(108,99,255,0.05)",
                    "0 0 100px rgba(108,99,255,0.1)",
                    "0 0 60px rgba(108,99,255,0.05)",
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="relative aspect-square w-full max-w-md">
                {/* Glass border frame */}
                <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-accent/15 via-transparent to-accent/5 p-px">
                  <div className="h-full w-full rounded-3xl bg-bg-surface/90 backdrop-blur-sm" />
                </div>

                {/* Inner terminal content */}
                <div className="absolute inset-4 flex flex-col justify-center rounded-2xl border border-border/60 bg-bg-primary/90 p-8 backdrop-blur-md">
                  {/* Terminal header */}
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-500/70 transition-colors hover:bg-red-500" />
                      <div className="h-3 w-3 rounded-full bg-yellow-500/70 transition-colors hover:bg-yellow-500" />
                      <div className="h-3 w-3 rounded-full bg-green-500/70 transition-colors hover:bg-green-500" />
                    </div>
                    <span className="text-[10px] font-mono text-text-muted tracking-wider uppercase">
                      terminal
                    </span>
                  </div>

                  {/* Code snippet — staggered line reveal */}
                  <motion.div
                    className="space-y-3 font-mono text-sm"
                    variants={{
                      hidden: {},
                      visible: {
                        transition: { staggerChildren: 0.08, delayChildren: 0.8 },
                      },
                    }}
                    initial="hidden"
                    animate="visible"
                  >
                    {[
                      { indent: 0, content: <><span className="text-accent">const</span> <span className="text-text-primary">developer</span> <span className="text-text-muted">=</span> {"{"}</> },
                      { indent: 1, content: <>name: <span className="text-success">&quot;{siteConfig.name}&quot;</span>,</> },
                      { indent: 1, content: <>background: <span className="text-success">&quot;Process Engineering&quot;</span>,</> },
                      { indent: 1, content: <>role: <span className="text-success">&quot;Junior Fullstack Developer&quot;</span>,</> },
                      { indent: 1, content: <>stack: <span className="text-warning">[</span><span className="text-success">&quot;Next.js&quot;</span>, <span className="text-success">&quot;TypeScript&quot;</span>, <span className="text-success">&quot;Node.js&quot;</span>, <span className="text-success">&quot;React&quot;</span>, <span className="text-success">&quot;Tailwind&quot;</span><span className="text-warning">]</span>,</> },
                      { indent: 1, content: <>focus: <span className="text-success">&quot;Learning fast. Building real projects. Writing clean code.&quot;</span>,</> },
                      { indent: 0, content: <><span className="text-text-muted">{"}"}</span></> },
                    ].map((line, i) => (
                      <motion.p
                        key={i}
                        className="text-text-secondary"
                        style={{ paddingLeft: line.indent * 16 }}
                        variants={{
                          hidden: { opacity: 0, x: -8 },
                          visible: {
                            opacity: 1,
                            x: 0,
                            transition: {
                              duration: 0.4,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          },
                        }}
                      >
                        {line.content}
                      </motion.p>
                    ))}
                  </motion.div>

                  {/* Blinking cursor */}
                  <div className="mt-5 flex items-center gap-2 font-mono text-sm">
                    <span className="text-accent">{">"}</span>
                    <motion.span
                      className="inline-block h-4 w-0.5 bg-accent"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "linear" as const, times: [0, 0.5, 1] }}
                    />
                  </div>
                </div>

                {/* Floating accent elements */}
                <motion.div
                  className="absolute -right-4 top-1/4 h-16 w-16 rounded-xl border border-accent/20 bg-accent/5 backdrop-blur-sm"
                  animate={{ y: [-4, 4, -4], rotate: [0, 3, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute -left-4 bottom-1/4 h-12 w-12 rounded-lg border border-border bg-bg-surface-light/50 backdrop-blur-sm"
                  animate={{ y: [4, -4, 4], rotate: [0, -2, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />
                {/* Small dot accent */}
                <motion.div
                  className="absolute right-8 -bottom-2 h-3 w-3 rounded-full bg-accent/40"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </motion.div>

      {/* Scroll indicator — refined */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.div
          className="flex flex-col items-center gap-3"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-text-muted">
            Scroll
          </span>
          <div className="h-8 w-px bg-linear-to-b from-text-muted to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
