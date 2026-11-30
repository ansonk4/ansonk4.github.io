"use client";

import { useState } from "react";
import Image from "next/image";

type PortraitToggleProps = {
  name: string;
};

const portraitSrc = "/assets/portrait.webp";
const alternatePortraitSrc = "/assets/me.webp";
const portraitSizes = "(max-width: 340px) 50vw, (max-width: 560px) 170px, (max-width: 768px) 70vw, 290px";

export function PortraitToggle({ name }: PortraitToggleProps) {
  const [showAlternate, setShowAlternate] = useState(false);

  return (
    <button
      type="button"
      className="portrait-wrap"
      onClick={() => setShowAlternate((current) => !current)}
      aria-label={`Swap portrait image for ${name}`}
      aria-pressed={showAlternate}
      data-portrait={showAlternate ? "alternate" : "default"}
    >
      <Image
        src={portraitSrc}
        alt={showAlternate ? "" : `Portrait of ${name}`}
        aria-hidden={showAlternate}
        fill
        sizes={portraitSizes}
        priority
        className="portrait-image portrait-image-default"
      />
      <Image
        src={alternatePortraitSrc}
        alt={showAlternate ? `Portrait of ${name}` : ""}
        aria-hidden={!showAlternate}
        fill
        sizes={portraitSizes}
        loading="eager"
        className="portrait-image portrait-image-alternate"
      />
      <svg className="portrait-swap-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M20 12a8 8 0 1 1-2.34-5.66" />
        <path d="M20 4v4.5h-4.5" />
      </svg>
    </button>
  );
}
