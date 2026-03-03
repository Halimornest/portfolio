"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import SectionDivider from "@/components/ui/SectionDivider";
import { siteConfig } from "@/lib/constants";
import { revealUp, viewportConfig } from "@/lib/animations/variants";

/* ============================================
   FOOTER — Premium minimal with depth
   ============================================ */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12">
      <SectionDivider variant="gradient" />

      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="flex flex-col items-center justify-between gap-6 pt-8 sm:flex-row"
        >
          <motion.p variants={revealUp} className="text-sm text-text-muted">
            &copy; {currentYear}{" "}
            <span className="text-text-secondary">{siteConfig.name}</span>.
            
          </motion.p>

          <motion.div variants={revealUp} className="flex items-center gap-6">
            {[
              { label: "GitHub", href: siteConfig.socials.github },
              { label: "LinkedIn", href: siteConfig.socials.linkedin },
              { label: "Email", href: `mailto:${siteConfig.email}` },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                className="text-sm text-text-muted transition-all duration-300 hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        </motion.div>

        
      </Container>
    </footer>
  );
}
