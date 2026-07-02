"use client";

import Nav from "@/app/components/nav";

export default function ArchivePage() {
  return (
    <div className="page-shell t-body">
      <Nav />

      <section className="page-hero grid-padding min-h-[50vh] flex items-center">
        <h1 className="t-about max-w-4xl">
          Archived collection of projects I&apos;ve done during my career.
        </h1>
      </section>
    </div>
  );
}
