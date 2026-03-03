"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import CinematicSection from "@/components/ui/CinematicSection";
import MagneticButton from "@/components/ui/MagneticButton";
import SectionDivider from "@/components/ui/SectionDivider";
import GradientOrb from "@/components/ui/GradientOrb";
import { revealUp, viewportConfig } from "@/lib/animations/variants";
import { siteConfig } from "@/lib/constants";

/* ============================================
   CONTACT SECTION — Premium CTA with depth
   ============================================ */

export default function Contact() {
  return (
    <CinematicSection id="contact" className="relative py-28 sm:py-36 overflow-hidden">
      {/* Background depth */}
      <GradientOrb
        className="left-[50%] top-[20%] -translate-x-1/2"
        size={700}
        blur={140}
        opacity={0.04}
        color="var(--color-accent)"
        parallaxSpeed={0.05}
      />

      <SectionDivider variant="gradient" />

      <Container className="relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
          }}
          className="mx-auto flex max-w-2xl flex-col items-center gap-7 text-center pt-16"
        >
          <motion.p
            variants={revealUp}
            className="text-sm font-medium uppercase tracking-[0.2em] text-accent"
          >
            Contact
          </motion.p>

          <motion.h2
            variants={revealUp}
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-[1.15]"
          >
            Let&apos;s build modern{" "}
            <span className="bg-linear-to-r from-accent to-[#a78bfa] bg-clip-text text-transparent">
              web experiences
            </span>
            .
          </motion.h2>

          <motion.div
            variants={revealUp}
            className="mx-auto h-px w-16 bg-linear-to-r from-transparent via-accent to-transparent"
          />

          <motion.p
            variants={revealUp}
            className="text-lg leading-relaxed text-text-secondary max-w-lg"
          >
            I&apos;m currently open to new opportunities and collaborations. Whether
            you have a project in mind or just want to connect — I&apos;d love to
            hear from you.
          </motion.p>

          <motion.div
            variants={revealUp}
            className="flex flex-wrap justify-center gap-4 pt-4"
          >
            
            <MagneticButton
              variant="secondary"
              size="lg"
              href={siteConfig.socials.linkedin}
              external
            >
              Connect on LinkedIn
            </MagneticButton>
          </motion.div>

          {/* Decorative — bottom accent orb */}
          
        </motion.div>
      </Container>
    </CinematicSection>
  );
}
