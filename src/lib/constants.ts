/* ============================================
   SITE CONFIGURATION & CONSTANTS
   ============================================ */

export const siteConfig = {
  name: "Halim Ornest Asriandy Putra", // Replace with your name
  title: "Process Engineer → Web Developer",
  tagline: "Engineering mindset. Modern web execution.",
  description:
    "Portfolio of a Process Engineer transitioning into Web Development — building modern, performant web experiences with an engineering-first approach.",
  url: "https://yourdomain.com",
  email: "halimornest14@gmail.com",
  socials: {
    github: "https://github.com/Halimornest",
    linkedin: "https://www.linkedin.com/in/halimornest/",
    twitter: "https://twitter.com/yourusername",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;
