"use client";

import { useEffect, useRef, useState, type TransitionEvent } from "react";

type EmailCopyProps = {
  email: string;
};

function CopyIcon() {
  return (
    <svg className="email-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 8h10v12H8z" />
      <path d="M6 16H4V4h12v2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="email-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5 10 17 19 7" />
    </svg>
  );
}

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall back for browsers that expose the API but reject this call.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

// Fallback in case `transitionend` never fires (e.g. reduced motion or a
// cancelled transition). Longer than the 140ms fade in globals.css.
const ICON_FADE_FALLBACK_MS = 400;
const ALWAYS_VISIBLE_QUERY = "(hover: none), (max-width: 820px)";

export function EmailCopy({ email }: EmailCopyProps) {
  // `copied` drives the visible state; `showCheck` decides which icon is drawn.
  // They split while the icon fades out so the tick fades away instead of the
  // copy icon flashing in for the duration of the fade.
  const [copied, setCopied] = useState(false);
  const [showCheck, setShowCheck] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
      resetTimer.current = null;
    }
    if (fadeTimer.current) {
      clearTimeout(fadeTimer.current);
      fadeTimer.current = null;
    }
  };

  useEffect(() => clearTimers, []);

  const iconStaysVisible = () => {
    const button = buttonRef.current;
    if (!button) {
      return true;
    }
    return (
      window.matchMedia(ALWAYS_VISIBLE_QUERY).matches ||
      button.matches(":hover") ||
      button.matches(":focus-visible")
    );
  };

  const handleCopy = async () => {
    await copyText(email);
    clearTimers();
    setCopied(true);
    setShowCheck(true);

    resetTimer.current = setTimeout(() => {
      resetTimer.current = null;
      setCopied(false);

      if (iconStaysVisible()) {
        // Icon remains on screen (hover, keyboard focus or touch layout):
        // swap straight back to the copy icon.
        setShowCheck(false);
        return;
      }

      // Icon is fading out: keep the tick until it is fully hidden.
      fadeTimer.current = setTimeout(finishFade, ICON_FADE_FALLBACK_MS);
    }, 1800);
  };

  const finishFade = () => {
    if (fadeTimer.current) {
      clearTimeout(fadeTimer.current);
      fadeTimer.current = null;
      setShowCheck(false);
    }
  };

  const handleTransitionEnd = (event: TransitionEvent<HTMLSpanElement>) => {
    if (event.propertyName === "opacity") {
      finishFade();
    }
  };

  // Hovering back mid-fade should show the copy icon, not a stale tick.
  const handlePointerEnter = finishFade;

  const className = ["email", copied ? "email-copied" : ""].filter(Boolean).join(" ");

  return (
    <button
      ref={buttonRef}
      className={className}
      type="button"
      onClick={handleCopy}
      onPointerEnter={handlePointerEnter}
    >
      <span>{email}</span>
      <span
        className="email-icon-wrap"
        aria-hidden="true"
        onTransitionEnd={handleTransitionEnd}
      >
        {showCheck ? <CheckIcon /> : <CopyIcon />}
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email copied" : "Copy email"}
      </span>
    </button>
  );
}
