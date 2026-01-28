"use client";

import { Trophy, BookOpen, Award, Star } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const achievements = [
  {
    icon: Trophy,
    title: "650+ Problems Solved",
    description: "Competitive programming across ACM, Codeforces, and other platforms",
    gradient: "from-yellow-500/20 to-orange-500/20",
    iconColor: "text-yellow-500",
  },
  {
    icon: Award,
    title: "2nd Runner Up",
    description: "DIU Take-off Programming Contest (Spring 2022)",
    gradient: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-500",
  },
  {
    icon: BookOpen,
    title: "Professional Certifications",
    description: "Git, SQL, and Front-End Development from Coursera & DataCamp",
    gradient: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-500",
  },
];

export function Achievements() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Star className="w-4 h-4 fill-current" />
            <span>Recognition</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Achievements</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Milestones and certifications along my journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm",
                "hover:border-primary/20 transition-all duration-300 hover:shadow-lg",
                "group relative overflow-hidden"
              )}
            >
              <div className={cn(
                "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br",
                achievement.gradient
              )} />
              
              <div className="relative z-10">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center mb-6",
                  "bg-background shadow-inner",
                  achievement.iconColor
                )}>
                  <achievement.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-3">{achievement.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
