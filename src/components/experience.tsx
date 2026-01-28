"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const experiences = [
  {
    title: "Software Engineer",
    company: "Self-Employed / Freelance",
    type: "Work",
    location: "Dhaka, Bangladesh",
    period: "2024 - Present",
    description:
      "Developing scalable full-stack applications for diverse clients. Specializing in Next.js, React, and modern backend architectures.",
    tags: ["Next.js", "React", "Node.js"],
    gradient: "from-blue-500/20 to-cyan-500/20",
    icon: Briefcase,
  },
  {
    title: "Competitive Programmer",
    company: "Codeforces / LeetCode",
    type: "Achievement",
    location: "Remote",
    period: "2021 - Present",
    description:
      "Solved 650+ algorithmic problems. Actively participating in contests to sharpen problem-solving skills.",
    tags: ["Albums", "C++", "Python"],
    gradient: "from-purple-500/20 to-pink-500/20",
    icon: Briefcase, // Or a Trophy icon if available
  },
  {
    title: "B.Sc. in Computer Science",
    company: "Daffodil International University",
    type: "Education",
    location: "Dhaka, Bangladesh",
    period: "2021 - 2025",
    description:
      "Maintaining a strong academic record while actively leading university programming clubs and hackathons.",
    tags: ["CS", "Leadership", "Research"],
    gradient: "from-amber-500/20 to-orange-500/20",
    icon: GraduationCap,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
         <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
         <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
           className="mb-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Briefcase className="w-4 h-4" />
                <span>My Journey</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold">Experience & Education</h2>
            </div>
            <p className="text-muted-foreground text-lg max-w-md">
              A glimpse into my professional career, academic background, and continuous learning journey.
            </p>
          </div>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group relative h-full"
            >
              <div className={cn(
                "relative h-full overflow-hidden rounded-3xl p-8",
                "bg-card/50 backdrop-blur-xl border border-white/10 dark:border-white/5",
                "transition-all duration-300 hover:scale-[1.02] hover:shadow-xl",
                "flex flex-col justify-between gap-8"
              )}>
                {/* Gradient Background on Hover */}
                <div className={cn(
                  "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br",
                  exp.gradient
                )} />

                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-3 rounded-2xl bg-background/50 backdrop-blur-md border border-white/10 text-primary group-hover:scale-110 transition-transform duration-300">
                      <exp.icon className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium py-1 px-3 rounded-full bg-background/50 border border-white/10 text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{exp.title}</h3>
                  <div className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
                    {exp.company}
                    <span className="w-1 h-1 rounded-full bg-border" />
                    {exp.location}
                  </div>

                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {exp.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map(tag => (
                    <span 
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-muted-foreground group-hover:text-foreground group-hover:border-primary/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
