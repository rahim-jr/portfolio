"use client";

import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const HeroScene = dynamic(
  () => import("@/components/hero-scene").then((mod) => mod.HeroScene),
  { ssr: false }
);

const socialLinks = [
  { icon: Github, href: "https://github.com/rahim-jr", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/foundyourahim", label: "LinkedIn" },
  { icon: Mail, href: "mailto:rahim.cse.diu@gmail.com", label: "Email" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* 3D Background */}
      <HeroScene />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-primary font-mono text-sm mb-6 tracking-wide uppercase">
              Hello, I&apos;m
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight mb-8 text-foreground"
          >
            Md. Abdur Rahim
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl sm:text-3xl text-muted-foreground font-light mb-8"
          >
            Software Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-muted-foreground text-lg mb-10 leading-relaxed max-w-xl"
          >
            Building scalable systems with clean code. Full-stack engineer focused on performance, clarity, and exceptional user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a
              href="#projects"
              className={cn(
                "px-8 py-4 rounded-full font-medium text-white",
                "bg-primary",
                "hover:bg-primary/90 hover:scale-105 transition-all duration-300",
                "shadow-lg shadow-primary/25"
              )}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className={cn(
                "px-8 py-4 rounded-full font-medium",
                "bg-secondary text-secondary-foreground border border-transparent",
                "hover:bg-secondary/80 hover:scale-105 transition-all duration-300"
              )}
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex gap-4"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary/50 text-muted-foreground hover:text-primary hover:bg-secondary transition-all duration-300 hover:scale-110"
                aria-label={link.label}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
