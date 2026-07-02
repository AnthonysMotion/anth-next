"use client";

import Nav from "@/app/components/nav";

export default function ContactPage() {
  return (
    <div className="page-shell t-body">
      <Nav />

      <section className="page-hero grid-padding">
        <div className="page-grid-2">
          <div className="flex flex-col justify-center">
            <h1 className="t-about mb-[var(--grid-gutter)]">Get in touch.</h1>
            <p className="mb-[calc(var(--grid-gutter)*2)]">
              Whether you have a project, collaboration, or just want to say
              hello, feel free to drop a message below. I&apos;ll get back to you
              as soon as possible.
            </p>

            <div className="flex flex-col gap-2">
              <span>
                <a
                  href="mailto:hello@anthonythach.com"
                  className="link-underline hover:opacity-50 transition-opacity"
                >
                  hello@anthonythach.com
                </a>
              </span>
              <span>Auckland, New Zealand</span>
            </div>
          </div>

          <form className="flex flex-col gap-6 self-center w-full max-w-md">
            <input
              type="text"
              placeholder="Your Name"
              className="form-field"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="form-field"
            />
            <textarea
              placeholder="Your Message"
              className="form-field min-h-40"
            />
            <button type="submit" className="form-button">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
