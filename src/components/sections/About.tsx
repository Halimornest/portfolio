"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import CinematicSection from "@/components/ui/CinematicSection";
import { StaggerReveal } from "@/components/ui/ScrollReveal";
import SectionDivider from "@/components/ui/SectionDivider";
import GradientOrb from "@/components/ui/GradientOrb";
import Parallax from "@/components/ui/Parallax";
import TiltCard from "@/components/ui/TiltCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeInUp, revealUp, viewportConfig } from "@/lib/animations/variants";

const skills = [
  { label: "React / Next.js", icon: "FE", level: "Frontend" },
  { label: "TypeScript", icon: "TS", level: "Language" },
  { label: "Node.js", icon: "BE", level: "Backend" },
  { label: "JavaScript", icon: "JS", level: "Language" },
  { label: "Tailwind CSS", icon: "UI", level: "Styling" },
  { label: "System Design", icon: "SD", level: "Architecture" },
];

export default function About() {
  return (
    <CinematicSection id="about" className="relative overflow-hidden py-24 sm:py-28 lg:py-32">
      <GradientOrb
        className="-right-40 top-[18%]"
        size={440}
        blur={110}
        opacity={0.03}
        color="var(--color-accent)"
        parallaxSpeed={0.1}
      />

      <SectionDivider variant="gradient" />

      <Container className="relative z-10">
        <div className="grid gap-12 pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pt-14">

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
            <SectionHeading
              label="About"
              title={
                <>
                  Engineering discipline,
                  <span className="block bg-linear-to-r from-accent to-sky-300 bg-clip-text text-transparent">
                    product-focused execution.
                  </span>
                </>
              }
              description="I translate structured thinking into web products that are maintainable, scalable, and easy to use."
            />

            <motion.p variants={revealUp} className="max-w-xl text-base leading-relaxed text-text-muted">
              With a background in Process Engineering, I naturally think in systems and optimization loops. In web development, that helps me ship features with better architecture, cleaner flows, and measurable outcomes.
            </motion.p>

            <motion.p variants={revealUp} className="max-w-xl text-base leading-relaxed text-text-muted">
              I currently focus on fullstack projects using React, Next.js, and Node.js while continuously improving performance, accessibility, and code quality.
            </motion.p>
          </motion.div>

          <Parallax speed={0.05} className="pt-2">
            <StaggerReveal className="grid grid-cols-1 gap-3 sm:grid-cols-2" staggerDelay={0.06}>
              {skills.map((skill) => (
                <motion.div key={skill.label} variants={fadeInUp}>
                  <TiltCard tiltStrength={4} className="group">
                    <div className="rounded-2xl border border-border/70 bg-bg-surface/70 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-bg-elevated/90">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-bg-primary/70 px-2 font-mono text-xs text-accent">
                          {skill.icon}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-text-muted transition-colors group-hover:text-accent">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-text-primary transition-colors group-hover:text-accent">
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
