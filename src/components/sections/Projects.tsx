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
import SectionHeading from "@/components/ui/SectionHeading";
import {
  fadeInUp,
  cardHover,
} from "@/lib/animations/variants";
import Image from "next/image"; 

const projects = [
  {
    title: "Cuanify — AI-Powered Business Dashboard",
    description:
      "Designed and built a modern business dashboard focused on sales analytics, inventory tracking, and performance monitoring for small businesses.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://cuanify-chi.vercel.app/",
    repoUrl: "#",
    image: "/projects/cuanify.png",
    accent: "from-accent/20 to-blue-600/20",
  },
  {
    title: "Soraimeatshop — Modern Meat E-commerce",
    description:
      "Built a responsive e-commerce interface with product filtering, cart state management, and wishlist functionality.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://soraimeatshop.vercel.app/",
    repoUrl: "#",
    image: "/projects/meetshop.png",
    accent: "from-purple-600/20 to-accent/20",
  },
  {
    title: "Dior Dungeon — AI Interactive Story Engine",
    description:
      "Developed an AI-driven interactive storytelling platform with real-time room sessions and dynamic narrative generation.",
    tags: ["React", "Node.js", "Tailwind CSS"],
    liveUrl: "https://gen-lang-client-0652984293.web.app/",
    repoUrl: "#",
    image: "/projects/diordungeon.png",
    accent: "from-indigo-600/20 to-violet-600/20",
  },
  {
    title: "Baby Feast Diary",
    description:
      "AI-powered baby food journaling app that helps parents track meals, monitor nutrition, and get safe, age-appropriate food recommendations during the weaning (MPASI) phase.",
    tags: ["Next.js", "TypeScript", "AI", "Prisma", "Supabase", "Redis"],
    liveUrl: "https://babyfeastdiary.vercel.app",
    repoUrl: "https://github.com/Halimornest/babyfeastdiary",
    image: "/projects/projectsbaby.png",
    accent: "from-emerald-500/20 to-cyan-500/20",
  },
];

export default function Projects() {
  return (
    <CinematicSection id="projects" className="relative overflow-hidden py-24 sm:py-28 lg:py-32">
      <GradientOrb
        className="-left-42 top-[26%]"
        size={440}
        blur={110}
        opacity={0.025}
        color="var(--color-accent)"
        parallaxSpeed={0.08}
      />

      <SectionDivider variant="gradient" />

      <Container className="relative z-10">
        <StaggerReveal className="flex flex-col gap-12" staggerDelay={0.08}>
          <SectionHeading
            label="Projects"
            title={
              <>
                Selected builds with
                <span className="block bg-linear-to-r from-accent to-sky-300 bg-clip-text text-transparent">
                  measurable outcomes.
                </span>
              </>
            }
            description="A focused collection of products where I handled UI implementation, front-end architecture, and interaction design."
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <motion.div key={project.title} variants={fadeInUp}>
                <TiltCard tiltStrength={4} className="group h-full">
                  <motion.article
                    className="relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border border-border/60 bg-bg-surface/70 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-accent/40"
                    whileHover={cardHover}
                  >
                    <div className={`absolute top-0 left-0 right-0 h-px bg-linear-to-r ${project.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                    <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-accent/3 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl">
                      {project.image && (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          loading="lazy"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      )}

                      <div className={`absolute inset-0 bg-linear-to-br ${project.accent} opacity-20`} />
                    </div>

                    <div className="relative flex flex-col gap-3 flex-1">
                      <h3 className="text-lg font-semibold leading-snug text-text-primary transition-colors duration-300 group-hover:text-accent">
                        {project.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-text-secondary/95">
                        {project.description}
                      </p>

                      <div className="mt-auto flex flex-wrap gap-2 pt-3">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-3 border-t border-border/40 pt-3">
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
