"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-card/50">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8">About Me</h2>
          
          <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
            <p>
              I&apos;m a Computer Science graduate from <span className="text-foreground font-medium">Daffodil International University</span>, 
              passionate about building software that matters. My journey started with a curiosity for how things work, 
              which led me to dive deep into <span className="text-foreground font-medium">Full Stack Development</span>.
            </p>
            <p>
              I specialize in building <span className="text-primary font-medium">scalable web applications</span> and 
              <span className="text-primary font-medium"> robust backend systems</span>. 
              Whether it's optimizing database queries or crafting pixel-perfect UIs with Next.js, 
              I love the challenge of creating efficient, clean solutions.
            </p>
            <p>
              When I&apos;m not coding, you&apos;ll find me solving competitive programming challenges, 
              contributing to open-source projects, or exploring the latest developments in cloud infrastructure.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">650+</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Problems Solved</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">5+</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Major Projects</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">2025</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Graduation Year</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
