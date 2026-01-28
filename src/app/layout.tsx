import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Md. Abdur Rahim | Software Engineer",
    template: "%s | Md. Abdur Rahim",
  },
  description:
    "Full-stack software engineer specializing in scalable systems, React, Next.js, and modern web technologies. Based in Dhaka, Bangladesh.",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Python",
    "Go",
    "Web Development",
    "Dhaka",
    "Bangladesh",
  ],
  authors: [{ name: "Md. Abdur Rahim", url: "https://github.com/rahim-jr" }],
  creator: "Md. Abdur Rahim",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rahim-portfolio.vercel.app",
    title: "Md. Abdur Rahim | Software Engineer",
    description:
      "Building scalable systems with clean code. Explore my projects and skills.",
    siteName: "Md. Abdur Rahim Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Abdur Rahim | Software Engineer",
    description:
      "Full-stack developer focused on building scalable systems with clean code.",
    creator: "@foundyourahim",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        {/* Accessibility Skip Link */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium transition-transform"
        >
          Skip to main content
        </a>

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <Navbar />
          <main id="main-content" className="min-h-screen relative flex flex-col">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
