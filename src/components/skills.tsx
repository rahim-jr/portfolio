"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Cpu } from "lucide-react";
import { MouseEvent } from "react";

// Using Simple Icons via CDN for accurate brand logos
const skills = [
  // Frontend
  { name: "React", slug: "react", color: "#61DAFB" },
  { name: "Next.js", slug: "nextdotjs", color: "#000000", darkColor: "#FFFFFF" },
  { name: "TypeScript", slug: "typescript", color: "#3178C6" },
  { name: "Tailwind", slug: "tailwindcss", color: "#06B6D4" },
  { name: "Framer", slug: "framer", color: "#0055FF" },
  { name: "Three.js", slug: "threedotjs", color: "#000000", darkColor: "#FFFFFF" },
  
  // Backend
  { name: "Node.js", slug: "nodedotjs", color: "#5FA04E" },
  { name: "Go", slug: "go", color: "#00ADD8" },
  { name: "Python", slug: "python", color: "#3776AB" },
  { name: "PostgreSQL", slug: "postgresql", color: "#4169E1" },
  { name: "MongoDB", slug: "mongodb", color: "#47A248" },
  { name: "Redis", slug: "redis", color: "#FF4438" },

  // DevOps / Tools
  { name: "Docker", slug: "docker", color: "#2496ED" },
  { name: "AWS", slug: "amazonwebservices", color: "#FF9900" },
  { name: "Linux", slug: "linux", color: "#FCC624" },
  { name: "Git", slug: "git", color: "#F05032" },
];

function SpotlightCard({ skill, index }: { skill: typeof skills[0], index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col items-center justify-center p-6 bg-zinc-50/50 dark:bg-zinc-900/50 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-300 overflow-hidden"
    >
      {/* Spotlight Gradient */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.15),
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-white dark:bg-zinc-950 flex items-center justify-center shadow-sm border border-zinc-100 dark:border-zinc-800 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 relative overflow-hidden">
           {/* Light Mode Icon */}
           <div 
             className="w-8 h-8 absolute dark:hidden transition-transform duration-300"
             style={{
               maskImage: `url(https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/${skill.slug}.svg)`,
               maskRepeat: 'no-repeat',
               maskPosition: 'center',
               maskSize: 'contain',
               WebkitMaskImage: `url(https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/${skill.slug}.svg)`,
               WebkitMaskRepeat: 'no-repeat',
               WebkitMaskPosition: 'center',
               WebkitMaskSize: 'contain',
               backgroundColor: skill.color, 
             }}
           />
           
           {/* Dark Mode Icon */}
           <div 
             className="w-8 h-8 absolute hidden dark:block transition-transform duration-300"
             style={{
               maskImage: `url(https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/${skill.slug}.svg)`,
               maskRepeat: 'no-repeat',
               maskPosition: 'center',
               maskSize: 'contain',
               WebkitMaskImage: `url(https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/${skill.slug}.svg)`,
               WebkitMaskRepeat: 'no-repeat',
               WebkitMaskPosition: 'center',
               WebkitMaskSize: 'contain',
               backgroundColor: skill.darkColor || skill.color,
             }}
           />
         </div>
         
         <span className="font-medium text-sm text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors">
           {skill.name}
         </span>
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
           className="mb-20 text-center"
        >
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 text-sm font-medium mb-6 border border-blue-100 dark:border-blue-800">
             <Cpu className="w-4 h-4" />
             <span>Stack</span>
           </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-foreground">
            Technologies I use. 
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The professional toolset I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skills.map((skill, index) => (
            <SpotlightCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
