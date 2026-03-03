"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import CinematicSection from "@/components/ui/CinematicSection";
import { StaggerReveal } from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import Badge from "@/components/ui/Badge";
import SectionDivider from "@/components/ui/SectionDivider";
import GradientOrb from "@/components/ui/GradientOrb";
import TiltCard from "@/components/ui/TiltCard";
import {
  fadeInUp,
  revealUp,
  cardHover,
} from "@/lib/animations/variants";
import Image from "next/image"; 

/* ============================================
   PROJECTS SECTION — Premium card layout
   ============================================ */

const projects = [
  {
    title: "Cuanify — AI-Powered Business Dashboard",
    description:
      "AI-powered business dashboard for UMKM featuring sales analytics, inventory tracking, POS operations, and smart forecasting in a modern, data-driven interface.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://cuanify-chi.vercel.app/",
    repoUrl: "#",
    image: "/projects/cuanify.png",
    accent: "from-accent/20 to-blue-600/20",
  },
  {
    title: "Soraimeatshop — Modern Meat E-commerce",
    description:
      "Modern e-commerce interface for a premium meat shop featuring product catalog, category filtering, cart management, and wishlist functionality.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://soraimeatshop.vercel.app/",
    repoUrl: "#",
    image: "/projects/meetshop.png",
    accent: "from-purple-600/20 to-accent/20",
  },
  {
    title: "Dior Dungeon — AI Interactive Story Engine",
    description:
      "AI-driven interactive storytelling platform with real-time room sessions and dynamic narrative generation.",
    tags: ["React", "Node.js", "Tailwind CSS"],
    liveUrl: "https://gen-lang-client-0652984293.web.app/",
    repoUrl: "#",
    image: "/projects/diordungeon.png",
    accent: "from-indigo-600/20 to-violet-600/20",
  },
];

export default function Projects() {
  return (
    <CinematicSection id="projects" className="relative py-28 sm:py-36 overflow-hidden">
      <GradientOrb
        className="-left-50 top-[30%]"
        size={500}
        blur={120}
        opacity={0.025}
        color="#7C3AED"
        parallaxSpeed={0.08}
      />

      <SectionDivider variant="gradient" />

      <Container className="relative z-10">
        <StaggerReveal className="flex flex-col gap-16" staggerDelay={0.08}>
          {/* Header */}
          <motion.div variants={revealUp} className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Projects
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] leading-[1.15]">
               Selected {" "}
              <span className="bg-linear-to-r from-accent to-[#a78bfa] bg-clip-text text-transparent">
                Projects
              </span>
              .
            </h2>
            <p className="mt-5 text-lg text-text-secondary max-w-lg">
              A collection of projects that showcase my transition from
              engineering to web development.
            </p>
          </motion.div>

          {/* Project cards grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <motion.div key={project.title} variants={fadeInUp}>
                <TiltCard tiltStrength={4} className="group h-full">
                  <motion.article
                    className="relative flex h-full flex-col gap-5 rounded-2xl border border-border/50 bg-bg-surface/60 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-accent/25 overflow-hidden"
                    whileHover={cardHover}
                  >
                    {/* Top accent gradient bar */}
                    <div className={`absolute top-0 left-0 right-0 h-px bg-linear-to-r ${project.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

                    {/* Hover glow */}
                    <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-accent/2 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    {/* Placeholder image with gradient overlay */}
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl">
                      {project.image && (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      )}

                      {/* Optional overlay biar tetap aesthetic */}
                      <div className={`absolute inset-0 bg-linear-to-br ${project.accent} opacity-20`} />
                    </div>

                    <div className="relative flex flex-col gap-3 flex-1">
                      <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-text-secondary">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-auto pt-3">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-3 pt-3 border-t border-border/30">
                        <MagneticButton
                          variant="ghost"
                          size="sm"
                          href={project.liveUrl}
                          external
                          magneticStrength={0.15}
                        >
                          Live Demo
                          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                          </svg>
                        </MagneticButton>
                        <MagneticButton
                          variant="ghost"
                          size="sm"
                          href={project.repoUrl}
                          external
                          magneticStrength={0.15}
                        >
                          Source
                        </MagneticButton>
                      </div>
                    </div>
                  </motion.article>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </StaggerReveal>
      </Container>
    </CinematicSection>
  );
}
