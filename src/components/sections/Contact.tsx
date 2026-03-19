"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import CinematicSection from "@/components/ui/CinematicSection";
import MagneticButton from "@/components/ui/MagneticButton";
import SectionDivider from "@/components/ui/SectionDivider";
import GradientOrb from "@/components/ui/GradientOrb";
import SectionHeading from "@/components/ui/SectionHeading";
import { revealUp, viewportConfig } from "@/lib/animations/variants";
import { siteConfig } from "@/lib/constants";

export default function Contact() {
  return (
    <CinematicSection id="contact" className="relative overflow-hidden py-24 sm:py-28 lg:py-32">
      <GradientOrb
        className="left-[50%] top-[14%] -translate-x-1/2"
        size={620}
        blur={120}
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
          className="mx-auto flex max-w-3xl flex-col items-center gap-8 pt-12 text-center lg:pt-14"
        >
          <SectionHeading
            align="center"
            label="Contact"
            title={
              <>
                Let&apos;s create something
                <span className="block bg-linear-to-r from-accent to-sky-300 bg-clip-text text-transparent">
                  useful and memorable.
                </span>
              </>
            }
            description="I am open to freelance collaborations, junior fullstack roles, and product-focused projects where performance and UX matter."
          />

          <motion.div
            variants={revealUp}
            className="mt-1 flex flex-wrap justify-center gap-3"
          >
            <MagneticButton variant="primary" size="lg" href={`mailto:${siteConfig.email}`}>
              Email Me
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              size="lg"
              href={siteConfig.socials.linkedin}
              external
            >
              Connect on LinkedIn
            </MagneticButton>
          </motion.div>

          <motion.p variants={revealUp} className="text-sm text-text-muted">
            Based in Indonesia. Available for remote collaboration.
          </motion.p>
        </motion.div>
      </Container>
    </CinematicSection>
  );
}
