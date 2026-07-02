"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "construction-banner-dismissed";
const BANNER_OFFSET = "2.75rem";

export default function ConstructionBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY) === "true";
    setVisible(!dismissed);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--banner-offset",
      visible ? BANNER_OFFSET : "0px",
    );
    return () => {
      document.documentElement.style.setProperty("--banner-offset", "0px");
    };
  }, [visible]);

  function dismiss() {
    localStorage.setItem(STORAGE_KEY, "true");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="construction-banner t-body"
      role="status"
      aria-live="polite"
    >
      <p>This website is still under construction.</p>
      <button
        type="button"
        onClick={dismiss}
        className="construction-banner-close"
        aria-label="Dismiss banner"
      >
        ×
      </button>
    </div>
  );
}
