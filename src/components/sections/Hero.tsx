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

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-svh items-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <GradientOrb
          className="-left-45 top-[12%]"
          size={640}
          blur={130}
          opacity={0.06}
          color="var(--color-accent)"
          parallaxSpeed={0.12}
        />
        <GradientOrb
          className="-right-24 top-[52%]"
          size={500}
          blur={110}
          opacity={0.05}
          color="#3B82F6"
          parallaxSpeed={-0.08}
        />
      </div>

      <div
        className="absolute inset-0 z-1 opacity-[0.015]"
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(var(--color-border) 1px, transparent 1px),
                           linear-gradient(90deg, var(--color-border) 1px, transparent 1px)`,
          backgroundSize: "70px 70px",
        }}
      />

      <div className="absolute bottom-0 left-0 right-0 z-3 h-28 bg-linear-to-t from-bg-primary to-transparent" />

      <motion.div style={{ opacity: opacityFade }} className="relative z-10 w-full">
        <Container>
          <div className="grid min-h-[82vh] items-center gap-14 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-18">
            <motion.div
              style={{ y: textY }}
              className="flex flex-col gap-8"
            >
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-8"
              >
                <motion.div variants={fadeInUp}>
                  <Badge variant="accent" className="px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em]">
                    <span className="relative mr-2 flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                    </span>
                    Open to opportunities
                  </Badge>
                </motion.div>

                <motion.div variants={heroHeadline}>
                  <CharReveal
                    as="h1"
                    className="text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl lg:text-[3.4rem] xl:text-[4rem]"
                    speed="normal"
                    animate
                    delay={0.3}
                  >
                    Clean products.
                  </CharReveal>
                  <motion.div
                    initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
                  >
                    <span className="block text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl lg:text-[3.4rem] xl:text-[4rem]">
                      <span className="bg-linear-to-r from-accent to-[#7dd3fc] bg-clip-text text-transparent">
                        Better interfaces
                      </span>{" "}
                      for real users.
                    </span>
                  </motion.div>
                </motion.div>

                <motion.p
                  variants={heroSubtext}
                  className="max-w-xl text-lg leading-relaxed text-text-secondary sm:text-xl"
                >
                  I am {siteConfig.name}, a fullstack developer with an engineering background. I build fast, clear, and maintainable web experiences with modern tooling and product-first thinking.
                </motion.p>

                <motion.div
                  variants={fadeInUp}
                  className="h-px w-20 bg-linear-to-r from-accent to-transparent"
                />

                <motion.div
                  variants={fadeInUp}
                  className="flex flex-wrap gap-3 pt-1"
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

                <motion.div
                  variants={fadeInUp}
                  className="grid max-w-xl grid-cols-3 gap-3 pt-2"
                >
                  {[
                    { value: "5+", label: "Projects built" },
                    { value: "98%", label: "Lighthouse target" },
                    { value: "24h", label: "Iteration cycle" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-border/70 bg-bg-surface/55 px-4 py-3"
                    >
                      <p className="text-lg font-semibold text-text-primary">{item.value}</p>
                      <p className="text-xs text-text-muted">{item.label}</p>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              variants={heroImage}
              initial="hidden"
              animate="visible"
              style={{ y: imageY }}
              className="relative hidden md:flex items-center justify-center"
            >
              <div className="relative w-full max-w-md">
                <div className="rounded-3xl border border-border/70 bg-bg-surface/70 p-5 shadow-[0_20px_70px_rgba(2,6,23,0.6)] backdrop-blur-md">
                  <div className="rounded-2xl border border-border/60 bg-bg-primary/85 p-6">
                    <div className="mb-5 flex items-center justify-between">
                    <div className="flex gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-500/70 transition-colors hover:bg-red-500" />
                      <div className="h-3 w-3 rounded-full bg-yellow-500/70 transition-colors hover:bg-yellow-500" />
                      <div className="h-3 w-3 rounded-full bg-green-500/70 transition-colors hover:bg-green-500" />
                    </div>
                    <span className="text-[10px] font-mono text-text-muted tracking-wider uppercase">
                      profile.ts
                    </span>
                  </div>

                  <motion.div
                    className="space-y-2.5 font-mono text-sm"
                    variants={{
                      hidden: {},
                      visible: {
                        transition: { staggerChildren: 0.07, delayChildren: 0.7 },
                      },
                    }}
                    initial="hidden"
                    animate="visible"
                  >
                    {[
                      { indent: 0, content: <><span className="text-accent">const</span> <span className="text-text-primary">developer</span> <span className="text-text-muted">=</span> {"{"}</> },
                      { indent: 1, content: <>name: <span className="text-success">&quot;{siteConfig.name}&quot;</span>,</> },
                      { indent: 1, content: <>role: <span className="text-success">&quot;Fullstack Developer&quot;</span>,</> },
                      { indent: 1, content: <>stack: <span className="text-warning">[</span><span className="text-success">&quot;Next.js&quot;</span>, <span className="text-success">&quot;TypeScript&quot;</span>, <span className="text-success">&quot;Node.js&quot;</span><span className="text-warning">]</span>,</> },
                      { indent: 1, content: <>focus: <span className="text-success">&quot;Performance, UX, clean architecture&quot;</span>,</> },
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
                              duration: 0.35,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          },
                        }}
                      >
                        {line.content}
                      </motion.p>
                    ))}
                  </motion.div>

                  <div className="mt-4 flex items-center gap-2 font-mono text-sm">
                    <span className="text-accent">{">"}</span>
                    <motion.span
                      className="inline-block h-4 w-0.5 bg-accent"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "linear" as const, times: [0, 0.5, 1] }}
                    />
                  </div>
                </div>
              </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 hidden sm:block"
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
