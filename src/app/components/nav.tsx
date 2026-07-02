'use client';

import { Link } from "next-view-transitions";
import { useState } from "react";

export default function Nav() {
  const [hovered, setHovered] = useState<string | null>(null);

  const links = [
    { name: 'HOME', href: '/' },
    { name: 'ARCHIVE', href: '/archive' },
    { name: 'ABOUT', href: '/about' },
    { name: 'CONTACT', href: '/contact' },
  ];

  return (
    <nav
      className="t-body fixed top-0 left-0 z-50 w-full bg-[var(--color-blanc)] text-[var(--color-noir)]"
    >
      <div className="grid-padding flex items-center justify-between pt-[calc(var(--grid-gutter)-0.2em)] pb-4">
        <Link
          href="/"
          className="hover:opacity-70 transition-opacity"
        >
          Anthony Thach
        </Link>

        <div className="flex justify-between w-1/2">
          {links.map((link) => {
            const isHovered = hovered === link.name;
            return (
              <Link
                key={link.name}
                href={link.href}
                onMouseEnter={() => setHovered(link.name)}
                onMouseLeave={() => setHovered(null)}
                className={`relative link-underline transition-opacity duration-300 ${
                  isHovered || hovered === null
                    ? 'opacity-100'
                    : 'opacity-20'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
