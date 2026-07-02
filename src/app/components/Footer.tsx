"use client";

import Link from "next/link";

const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/anthonythach/" },
  { name: "X", href: "https://twitter.com/anthonysmotion" },
  { name: "Instagram", href: "https://instagram.com/anthsvision" },
];

export default function Footer() {
  return (
    <footer className="app-footer grid-padding t-body">
      <div className="app-footer-say">
        <p className="t-about">Let&apos;s work together.</p>
      </div>

      <div className="app-footer-data">
        <div>
          <p>Auckland, New Zealand</p>
          <p>
            <a
              href="mailto:hello@anthonythach.com"
              className="hover:opacity-50 transition-opacity"
            >
              hello@anthonythach.com
            </a>
          </p>
        </div>

        <div className="app-footer-links">
          {socialLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline hover:opacity-50 transition-opacity"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <p className="app-footer-copy">
          &copy; {new Date().getFullYear()} Anthony Thach
        </p>
      </div>
    </footer>
  );
}
