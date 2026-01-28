import Link from "next/link";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const socialLinks = [
  { name: "GitHub", href: "https://github.com/rahim-jr", icon: Github },
  { name: "LinkedIn", href: "https://linkedin.com/in/foundyourahim", icon: Linkedin },
  { name: "Twitter", href: "https://x.com/foundyourahim", icon: Twitter },
  { name: "Email", href: "mailto:rahim.cse.diu@gmail.com", icon: Mail },
];

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/20">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground font-medium">
              © {new Date().getFullYear()} Md. Abdur Rahim. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              Built with Next.js, Tailwind CSS, and Framer Motion.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-all hover:scale-110"
                aria-label={link.name}
              >
                <link.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
