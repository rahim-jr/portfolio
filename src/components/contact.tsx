"use client";

import { useState } from "react";
import { Mail, MapPin, Github, Linkedin, Twitter, ArrowRight, Copy, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "email", icon: Mail, label: "Email Me", value: "rahim.cse.diu@gmail.com", href: "mailto:rahim.cse.diu@gmail.com", color: "hover:text-red-500 dark:hover:text-red-400" },
  { id: "linkedin", icon: Linkedin, label: "LinkedIn", value: "Connect with me", href: "https://linkedin.com/in/foundyourahim", color: "hover:text-blue-600 dark:hover:text-blue-400" },
  { id: "github", icon: Github, label: "GitHub", value: "View my code", href: "https://github.com/rahim-jr", color: "hover:text-gray-900 dark:hover:text-white" },
  { id: "twitter", icon: Twitter, label: "Twitter", value: "Follow updates", href: "https://x.com/foundyourahim", color: "hover:text-blue-400" },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("rahim.cse.diu@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <section id="contact" className="py-24 bg-muted/30 relative">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Let&apos;s Work Together</h2>
          <p className="text-muted-foreground text-lg mb-12">
            Have a project in mind or just want to chat? I&apos;m always open to discussing new projects, 
            creative ideas, or opportunities to be part of your visions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Main Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-3xl bg-card border border-border shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Send me an email</h3>
              <p className="text-muted-foreground mb-8">
                I usually respond within 24 hours.
              </p>
            </div>
            
            <div className="flex flex-col gap-4">
              <a 
                href="mailto:rahim.cse.diu@gmail.com"
                className="text-lg font-medium hover:text-primary transition-colors inline-flex items-center gap-2"
              >
                rahim.cse.diu@gmail.com
                <ArrowRight className="w-4 h-4" />
              </a>
              
              <button
                onClick={handleCopy}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg w-fit transition-all duration-200",
                  "bg-secondary text-secondary-foreground text-sm font-medium",
                  "hover:bg-secondary/80 focus:ring-2 focus:ring-primary/20",
                  copied && "bg-green-500/10 text-green-600 dark:text-green-500 hover:bg-green-500/20"
                )}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied to clipboard
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy email
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Social Links Grid */}
          <div className="grid grid-cols-2 gap-4">
            {navItems.slice(1).map((item, index) => (
              <motion.a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-3xl bg-card border border-border shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div className={`mb-4 transition-colors ${item.color}`}>
                  <item.icon className="w-8 h-8" />
                </div>
                <div>
                  <div className="font-semibold mb-1">{item.label}</div>
                  <div className="text-sm text-muted-foreground group-hover:text-primary transition-colors flex items-center gap-1">
                    {item.value} <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Location */}
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.5 }}
           className="mt-12 flex items-center gap-2 text-muted-foreground"
        >
          <MapPin className="w-4 h-4" />
          <span>Based in Dhaka, Bangladesh • Available for remote work</span>
        </motion.div>
      </div>
    </section>
  );
}
