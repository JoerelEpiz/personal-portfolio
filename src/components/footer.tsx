import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const linkClass =
  "w-fit text-sm text-white/65 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/JoerelEpiz",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/joerel-epiz-061651102/",
    icon: FaLinkedin,
  },
  { name: "Email", href: "mailto:joerelzipe@gmail.com", icon: Mail },
];

// Changed: Replaces the compact footer card with a responsive, image-backed portfolio footer and working site destinations.
export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-zinc-950 text-white">
      {/* Changed: Adds a local portfolio image with layered gradients for a cinematic, readable footer backdrop. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-100"
      />
      {/* Changed: Reduces overlay opacity to reveal more detail from the background image. */}
      {/* Changed: Uses a lighter gradient overlay for a more visible background image. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-zinc-950/10 via-zinc-950/30 to-zinc-950/75"
      />

      <div className="mx-auto max-w-7xl px-6 pb-6 pt-16 sm:px-10 sm:pt-20 lg:px-12">
        {/* Changed: Presents the portfolio identity beside four compact navigation columns on wide screens. */}
        <div className="grid gap-x-10 gap-y-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_repeat(4,minmax(0,1fr))] lg:gap-x-8 lg:pb-16">
          <div className="max-w-sm sm:col-span-2 lg:col-span-1">
            <Link
              href="#home"
              className="inline-flex flex-col rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span className="text-xl font-bold tracking-[0.12em]">
                JOEREL EPIZ
              </span>
              <span className="mt-1 text-xs font-medium tracking-wide text-white/55">
                Police Officer &amp; Software Developer
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/65">
              Building, learning, and growing through every project. Turning
              ideas into digital experiences.
            </p>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Police Officer by Day. Developer by Passion.
            </p>
          </div>

          <nav aria-label="About" className="flex flex-col items-start gap-3">
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
              About
            </h2>
            <Link href="#about" className={linkClass}>
              My Journey
            </Link>
            <Link href="#about" className={linkClass}>
              Experience
            </Link>
            <Link href="#about" className={linkClass}>
              Skills
            </Link>
          </nav>

          <nav
            aria-label="Projects"
            className="flex flex-col items-start gap-3"
          >
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Projects
            </h2>
            <Link href="#projects" className={linkClass}>
              Featured Projects
            </Link>
            <Link href="/projects/pro-8-directory" className={linkClass}>
              Public Safety Directory
            </Link>
            <Link href="/projects/pds-generator" className={linkClass}>
              PDS Generator
            </Link>
          </nav>

          <nav aria-label="Connect" className="flex flex-col items-start gap-3">
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Connect
            </h2>
            <a
              href="https://github.com/JoerelEpiz"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/joerel-epiz-061651102/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              LinkedIn
            </a>
            <a href="mailto:joerelzipe@gmail.com" className={linkClass}>
              Email
            </a>
          </nav>

          <nav aria-label="Explore" className="flex flex-col items-start gap-3">
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Explore
            </h2>
            <Link href="#home" className={linkClass}>
              Home
            </Link>
            <Link href="#projects" className={linkClass}>
              Projects
            </Link>
            <Link href="#contact" className={linkClass}>
              Contact
            </Link>
          </nav>
        </div>

        {/* Changed: Groups copyright and accessible social icon links in a rounded glass bar. */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.08] px-5 py-4 shadow-lg shadow-black/10 backdrop-blur-xl sm:flex-row sm:px-6">
          <p className="text-center text-xs text-white/60 sm:text-left">
            © 2026 Joerel Epiz. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                target={name === "Email" ? undefined : "_blank"}
                rel={name === "Email" ? undefined : "noopener noreferrer"}
                className="flex size-9 items-center justify-center rounded-full border border-white/10 text-white/65 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Icon size={16} strokeWidth={1.8} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
