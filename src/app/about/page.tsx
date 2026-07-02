"use client";

import Image from "next/image";
import Nav from "@/app/components/nav";

export default function AboutPage() {
  return (
    <div className="page-shell t-body">
      <Nav />

      <section className="page-hero grid-padding">
        <div className="page-grid-2">
          <div className="about-photo">
            <Image
              src="/img/img-2.png"
              alt="Anthony Thach"
              width={400}
              height={500}
              className="h-auto w-full object-cover"
              style={{ viewTransitionName: "about-profile-photo" }}
            />
          </div>
          <p className="t-about self-end">
            A New Zealand-based designer and full-stack developer, crafting
            sleek digital experiences for the world&apos;s biggest and most
            ambitious brands. Past clients include Lenovo ANZ, ESL FACEIT
            Group, Team PWR, Nova Esports, One NZ Warriors, ACI.Dev and more.
          </p>
        </div>
      </section>

      <section className="page-section grid-padding">
        <div className="page-grid-2">
          <div>
            <h2 className="page-label">Experience</h2>
            <ul className="page-list">
              <li>Software Development Internship @ ACI.Dev {"{NOW}"}</li>
              <li>Motion Designer @ ESL FACEIT Group {"{22 - 24}"}</li>
              <li>Graphic Designer @ One NZ Warriors {"{22 - 23}"}</li>
              <li>Creative Director @ Overt {"{19 - 21}"}</li>
            </ul>
          </div>

          <div>
            <h2 className="page-label">Services</h2>
            <ul className="page-list">
              <li>Graphic Design</li>
              <li>Motion Design</li>
              <li>Branding</li>
              <li>UI/UX Design</li>
              <li>Web Development</li>
              <li>Photography</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
