"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import CinematicSection from "@/components/ui/CinematicSection";
import { StaggerReveal } from "@/components/ui/ScrollReveal";
import SectionDivider from "@/components/ui/SectionDivider";
import GradientOrb from "@/components/ui/GradientOrb";
import Parallax from "@/components/ui/Parallax";
import TiltCard from "@/components/ui/TiltCard";
import { fadeInUp, revealUp, viewportConfig } from "@/lib/animations/variants";

/* ============================================
   ABOUT SECTION — Premium with depth layers
   ============================================ */

const skills = [
  { label: "React / Next.js", icon: "⚛", level: "" },
  { label: "TypeScript", icon: "TS", level: "" },
  { label: "Node.js", icon: "⬢", level: "" },
  { label: "JavaScript", icon: "JS", level: "" },
  { label: "Tailwind CSS", icon: "🎨", level: "" },
  { label: "System Design", icon: "◈", level: "" },
];

export default function About() {
  return (
    <CinematicSection id="about" className="relative py-28 sm:py-36 overflow-hidden">
      {/* Background depth layers */}
      <GradientOrb
        className="-right-50 top-[20%]"
        size={500}
        blur={120}
        opacity={0.03}
        color="var(--color-accent)"
        parallaxSpeed={0.12}
      />

      <SectionDivider variant="gradient" />

      <Container className="relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-20 pt-16">
          {/* Left — Text content with stagger */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
            }}
            className="flex flex-col gap-6"
          >
            <motion.p
              variants={revealUp}
              className="text-sm font-medium uppercase tracking-[0.2em] text-accent"
            >
              About
            </motion.p>

            <motion.h2
              variants={revealUp}
              className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] leading-[1.15]"
            >
              From optimizing processes
              <br />
              to{" "}
              <span className="bg-linear-to-r from-accent to-[#a78bfa] bg-clip-text text-transparent">
                building products
              </span>
              .
            </motion.h2>

            <motion.div
              variants={revealUp}
              className="h-px w-12 bg-linear-to-r from-accent to-transparent"
            />

            <motion.p
              variants={revealUp}
              className="text-lg leading-relaxed text-text-secondary max-w-xl"
            >
             With a background in Process Engineering, I approach web development with structured thinking, optimization, and a systems-oriented mindset.
            </motion.p>

            <motion.p
              variants={revealUp}
              className="text-base leading-relaxed text-text-muted max-w-xl"
            >
              Currently growing as a Junior Fullstack Developer, I focus on building real-world applications while continuously improving my understanding of modern architecture, performance, and clean code principles.
            </motion.p>
          </motion.div>

          {/* Right — Skills grid with tilt cards */}
          <Parallax speed={0.06} className="pt-4">
            <StaggerReveal className="grid grid-cols-2 gap-3" staggerDelay={0.06}>
              {skills.map((skill) => (
                <motion.div key={skill.label} variants={fadeInUp}>
                  <TiltCard tiltStrength={4} className="group">
                    <div className="rounded-xl border border-border/60 bg-bg-surface/80 p-5 backdrop-blur-sm transition-all duration-300 hover:border-accent/30 hover:bg-bg-elevated hover:shadow-[0_0_30px_rgba(108,99,255,0.06)]">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-lg not-italic">{skill.icon}</span>
                        <span className="text-[10px] font-medium uppercase tracking-widest text-text-muted group-hover:text-accent transition-colors">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-text-primary group-hover:text-accent transition-colors">
                        {skill.label}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </StaggerReveal>
          </Parallax>
        </div>
      </Container>
    </CinematicSection>
  );
}
