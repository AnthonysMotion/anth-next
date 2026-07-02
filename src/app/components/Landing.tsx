"use client";

import Image from "next/image";
import Link from "next/link";

const skills = [
  "Software Development",
  "Fullstack Development",
  "Web Development",
  "Photography",
  "Design",
];

const clients = [
  "Lenovo ANZ",
  "ESL FACEIT Group",
  "Team PWR",
  "One NZ Warriors",
];

const links = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/anthonythach/" },
  { name: "X", href: "https://twitter.com/anthonysmotion" },
  { name: "Instagram", href: "https://instagram.com/anthsvision" },
];

const techStack = [
  ["React", "Next.js", "JavaScript", "Node.js", "Java"],
  ["Python", ".NET", "PostgreSQL", "MongoDB", "Supabase"],
  ["Firebase", "Azure", "M365"],
];

export default function Landing() {
  return (
    <>
      <section className="landing-hero grid-padding t-body">
        <div>
          <main>
            <h1 className="t-h1">
              Anthony Thach 🤓 is a fullstack developer crafting sleek digital
              experiences for the ambitious
            </h1>
          </main>

          <footer className="landing-grid grid">
            <p className="col col1">
              Constantly striving to challenge myself and create seamless user
              experiences through design and development.
            </p>

            <div className="col2">
              <ul className="col col2bis">
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>

              <ul className="col col3">
                {clients.map((client) => (
                  <li key={client}>{client}</li>
                ))}
              </ul>
            </div>

            <ul className="col col4">
              {links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="hover:opacity-50 transition-opacity"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </footer>
        </div>
      </section>

      <section className="landing-about grid-padding t-body">
        <div className="landing-about-inner">
          <p className="t-about landing-about-text">
            I&apos;m a New Zealand-based fullstack developer and recent Computer Science graduate with hands-on experience in fullstack development, DevOps, and engineering.
            I&apos;m a total detail freak: always asking why, always delivering
            quality.
          </p>
          <div className="landing-about-photo">
            <Image
              src="/img/img-2.png"
              alt="Anthony Thach"
              fill
              sizes="50vw"
              className="object-cover"
              style={{ viewTransitionName: "landing-profile-photo" }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
