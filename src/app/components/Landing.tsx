"use client";

import Link from "next/link";

const skills = [
  "Web Development",
  "UI/UX Design",
  "API Integration",
  "Database Design",
];

const clients = [
  "Lenovo ANZ",
  "ESL FACEIT Group",
  "Team PWR",
  "Nova Esports",
  "One NZ Warriors",
  "ACI.Dev",
];

const links = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/anthonythach/" },
  { name: "X", href: "https://twitter.com/anthonysmotion" },
  { name: "Instagram", href: "https://instagram.com/anthsvision" },
  { name: "Archive", href: "/archive" },
];

export default function Landing() {
  return (
    <section className="landing-hero grid-padding t-body">
      <div>
        <main>
          <h1 className="t-h1">
            Anthony Thach&copy; is a fullstack developer crafting sleek digital
            experiences for ambitious brands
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
  );
}
