"use client";

import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "React Weather App",
    description:
      "Real-time weather forecasting with 5-day data visualizations and dynamic weather icons. Built with a focus on responsiveness and accessibility.",
    tags: ["React", "Weather API", "CSS"],
    github: "https://github.com/rahim-jr/react-weather-app",
  },
  {
    title: "Broadcast Server",
    description:
      "High-performance real-time chat and message broadcasting system using WebSockets. Handles thousands of concurrent connections efficiently.",
    tags: ["Go", "WebSockets", "Real-time"],
    github: "https://github.com/rahim-jr/Broadcast-Server",
  },
  {
    title: "Job Scraper Platform",
    description:
      "Automated platform for scraping and aggregating job listings. Features a FastAPI backend and a clean, filterable React frontend.",
    tags: ["Python", "FastAPI", "React"],
    github: "https://github.com/rahim-jr/Automated-Job-Scrapper",
  },
  {
    title: "Digit Recognition",
    description:
      "Deep learning model for recognizing handwritten digits with high accuracy. Trained on MNIST dataset and deployed via web interface.",
    tags: ["Python", "TensorFlow", "ML"],
    github: "https://github.com/rahim-jr/Digit-Recongntion-Kaggle",
  },
  {
    title: "E-commerce API",
    description:
      "Secure and scalable backend API with JWT authentication, product management, and order processing capabilities.",
    tags: ["Node.js", "TypeScript", "MongoDB"],
    github: "https://github.com/rahim-jr/Amazon-lite-ecommerce-lite",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/30 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg">
            A selection of projects I&apos;ve built to solve real-world problems.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={item}
              className={cn(
                "group relative flex flex-col p-6 h-full",
                "glass rounded-2xl border border-white/10 dark:border-white/5",
                "hover:border-primary/20 dark:hover:border-primary/20 transition-colors duration-300",
                "bg-card/50 backdrop-blur-sm"
              )}
            >
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group/link"
                  >
                    <Github className="w-4 h-4 transition-transform group-hover/link:-translate-y-0.5" />
                    Source Code
                  </a>
                  {/* Example for a live link if available in future */}
                  {/* <a href="#" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a> */}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
