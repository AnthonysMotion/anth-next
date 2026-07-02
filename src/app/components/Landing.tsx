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
    <section className="t-body min-h-screen flex flex-col bg-[#f4f3ed] text-[#171717] px-[max(20px,1.4vw)] pb-[max(20px,1.4vw)] pt-24">
      <main className="flex-1 flex items-center justify-center">
        <h1 className="t-h1 w-full">
          Anthony Thach&copy; is a fullstack developer crafting sleek digital
          experiences for ambitious brands
        </h1>
      </main>

      <footer className="grid grid-cols-2 lg:grid-cols-4 gap-x-[max(20px,1.4vw)] gap-y-12">
        <div className="col-span-2 lg:col-span-1">
          <p className="max-w-[22ch]">
            Constantly striving to challenge myself and create seamless user
            experiences through design and development.
          </p>
        </div>

        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <ul>
          {clients.map((client) => (
            <li key={client}>{client}</li>
          ))}
        </ul>

        <ul>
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
    </section>
  );
}
