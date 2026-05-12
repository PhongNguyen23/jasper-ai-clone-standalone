"use client";

import Image from "next/image";
import Link from "next/link";
import { startTransition, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRightIcon } from "@/components/icons";

type RoleKey =
  | "Performance"
  | "PR"
  | "Product"
  | "Brand"
  | "Content"
  | "Field";

type SolutionItem = {
  key: RoleKey;
  label: string;
  accent: string;
  accentText: string;
  soft: string;
  portrait: string;
  portraitAlt: string;
  cursor: string;
  cursorAlt: string;
  headline: string;
  cta: string;
  href: string;
  useCaseTitle: string;
  useCaseBody: string;
  footer: string;
};

const SOLUTIONS: SolutionItem[] = [
  {
    key: "Performance",
    label: "Performance Marketers",
    accent: "#45ff00",
    accentText: "#00063d",
    soft: "#d2ffc1",
    portrait: "/images/person-performance.webp",
    portraitAlt:
      "Smiling young woman with curly brown hair, glasses, and teal shirt against abstract green and black digital background.",
    cursor: "/images/cursor-performance.webp",
    cursorAlt:
      "Profile photo of a woman with dark curly hair and glasses next to the text 'Performance Marketer' on a light green background.",
    headline: "Scale personalization without slowing revenue.",
    cta: "Solutions for Performance Marketers",
    href: "/solutions/by-role/performance-marketers",
    useCaseTitle: "Social Media Campaign",
    useCaseBody:
      "Amplify your brand and engage followers with a cohesive social media campaign.",
    footer: "Enterprise only",
  },
  {
    key: "PR",
    label: "PR & Comms Marketer",
    accent: "#0095ff",
    accentText: "#ffffff",
    soft: "#ceebff",
    portrait: "/images/person-digital.webp",
    portraitAlt:
      "Smiling man with a mustache wearing an orange beanie and gray sweatshirt, resting his chin on his hand, against a blue pixelated and grid design background.",
    cursor: "/images/cursor-pr.webp",
    cursorAlt:
      "Illustration of a cursor arrow pointing to a blue label with text 'PR & Comms Marketer' accompanied by a smiling man wearing an orange beanie.",
    headline: "Move faster without losing message control.",
    cta: "Solutions for PR & Comms Marketers",
    href: "/solutions/by-role/pr-and-communications",
    useCaseTitle: "Press release",
    useCaseBody:
      "Share key company news and updates with well-crafted press release.",
    footer: "Publicly Available",
  },
  {
    key: "Product",
    label: "Product Marketers",
    accent: "#fff133",
    accentText: "#00063d",
    soft: "#fffdd9",
    portrait: "/images/person-product.webp",
    portraitAlt:
      "Young woman with curly afro hair wearing a white shirt and pearl necklace, holding a folder, looking to the side against an abstract yellow and black background.",
    cursor: "/images/cursor-product.webp",
    cursorAlt:
      "Icon showing a woman's photo inside a yellow circle with the text 'Product Marketer' and a cursor arrow pointing to the right.",
    headline: "Less time managing launches. More time shaping stories.",
    cta: "Solutions for Product Marketers",
    href: "/solutions/by-role/product-marketers",
    useCaseTitle: "Campaign Brief",
    useCaseBody:
      "Draft a comprehensive plan with goals and deliverables for a marketing campaign.",
    footer: "Publicly Available",
  },
  {
    key: "Brand",
    label: "Brand Marketers",
    accent: "#ff80c8",
    accentText: "#00063d",
    soft: "#ffe6f3",
    portrait: "/images/person-brand.webp",
    portraitAlt:
      "Smiling man with curly red hair and beard wearing glasses, a striped shirt, and a peach jacket with pink graphic background.",
    cursor: "/images/cursor-brand.webp",
    cursorAlt:
      "Brand Marketer text with an arrow cursor icon and a smiling man with glasses in a pink circle.",
    headline: "Protect your brand while you scale it.",
    cta: "Solutions for Brand Marketers",
    href: "/solutions/by-role/brand-marketers",
    useCaseTitle: "Ad Campaign",
    useCaseBody:
      "Target audiences on Meta, Google, and more with cohesive digital ads.",
    footer: "Publicly Available",
  },
  {
    key: "Content",
    label: "Content Marketers",
    accent: "#fa4028",
    accentText: "#fffdfc",
    soft: "#ffe8e2",
    portrait: "/images/person-content.webp",
    portraitAlt:
      "Smiling man with a beard wearing an olive green shirt against red and orange pixelated abstract background.",
    cursor: "/images/cursor-content.webp",
    cursorAlt:
      "Smiling man next to a red label with white text reading 'Content Marketer' and a paper airplane icon.",
    headline: "Turn content operations into a growth engine.",
    cta: "Solutions for Content Marketers",
    href: "/solutions/by-role/content-marketers",
    useCaseTitle: "Blog Post",
    useCaseBody:
      "Write long-form content that provides value, drives traffic, and enhances SEO.",
    footer: "Publicly Available",
  },
  {
    key: "Field",
    label: "Field Marketers",
    accent: "#7c5ac4",
    accentText: "#ffffff",
    soft: "#e7e3f7",
    portrait: "/images/person-field.webp",
    portraitAlt:
      "Smiling man with glasses wearing a mustard yellow shirt against a background of purple and lavender geometric shapes.",
    cursor: "/images/cursor-field.webp",
    cursorAlt:
      "Smiling man wearing glasses and a mustard sweater next to a purple label reading 'Field Marketer' with a paper plane icon.",
    headline: "Launch local campaigns at global speed.",
    cta: "Solutions for Field Marketers",
    href: "/solutions/by-role/field-marketers",
    useCaseTitle: "Landing Page",
    useCaseBody:
      "Transform site traffic into valuable leads through engaging landing pages.",
    footer: "Publicly Available",
  },
];

const CURSOR_CLASSES: Record<RoleKey, string> = {
  Product: "solutions-cursor--product",
  Content: "solutions-cursor--content",
  Brand: "solutions-cursor--brand",
  PR: "solutions-cursor--pr",
  Performance: "solutions-cursor--performance",
  Field: "solutions-cursor--field",
};

export function SolutionsSection() {
  const [activeRole, setActiveRole] = useState<RoleKey>("Performance");
  const sectionRef = useRef<HTMLElement>(null);

  const activeSolution = useMemo(
    () => SOLUTIONS.find((item) => item.key === activeRole) ?? SOLUTIONS[0],
    [activeRole],
  );

  // Scroll-triggered reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @keyframes solutions-swap-in {
          from {
            opacity: 0;
            transform: translateY(14px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Cursor float animation using CSS translate property (separate from transform) */
        @keyframes solutions-cursor-float {
          0%, 100% { translate: 0 0px; }
          50% { translate: 0 -8px; }
        }

        .solutions-section {
          overflow: clip;
          background: #ffffff;
          padding-block: clamp(4rem, 3.14rem + 4.29vw, 7rem);
          color: #00063d;
        }

        .solutions-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        /* ── Scroll-reveal: initial hidden states ── */
        .solutions-eyebrow,
        .solutions-heading,
        .solutions-intro,
        .solutions-pills,
        .solutions-stage {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.65s ease, transform 0.65s ease;
        }

        /* ── Scroll-reveal: visible states with stagger ── */
        .solutions-section.is-visible .solutions-eyebrow {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0s;
        }

        .solutions-section.is-visible .solutions-heading {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.1s;
        }

        .solutions-section.is-visible .solutions-intro {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.2s;
        }

        .solutions-section.is-visible .solutions-pills {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.3s;
        }

        .solutions-section.is-visible .solutions-stage {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 0.42s;
        }

        /* ── Eyebrow ── */
        .solutions-eyebrow {
          margin: 0;
        }

        .solutions-eyebrow span {
          display: inline-block;
          background: #dfffd4;
          padding: 0.22rem 0.42rem 0.18rem;
          font-family: "ABC ROM Mono", "Courier New", monospace;
          font-size: 0.75rem;
          font-weight: 450;
          line-height: 1;
          letter-spacing: 0.08em;
        }

        .solutions-heading {
          margin: 1.85rem 0 0;
          max-width: 15ch;
          font-family: Feature, Georgia, serif;
          font-size: clamp(3rem, 2.02rem + 3.86vw, 5rem);
          font-weight: 450;
          line-height: 1;
          letter-spacing: -0.03em;
          text-wrap: balance;
        }

        .solutions-intro {
          margin: 1.5rem 0 0;
          max-width: 32rem;
          font-size: 1rem;
          line-height: 1.4;
          letter-spacing: -0.01em;
          text-wrap: balance;
        }

        .solutions-pills {
          margin-top: 1.65rem;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.5rem;
        }

        .solutions-pill {
          border: 0;
          border-radius: 0.25rem;
          background: #eef0f6;
          padding: 0.5rem;
          color: #4d567d;
          font-family: "ABC ROM", Arial, sans-serif;
          font-size: 1rem;
          font-weight: 450;
          line-height: 1.4;
          letter-spacing: -0.01em;
          transition:
            background-color 180ms ease,
            color 180ms ease,
            transform 180ms ease;
          cursor: pointer;
        }

        .solutions-pill:hover {
          transform: translateY(-1px);
        }

        .solutions-pill.is-active {
          background: var(--solutions-accent);
          color: var(--solutions-accent-text);
        }

        .solutions-stage {
          position: relative;
          isolation: isolate;
          margin: 3rem auto 0;
          width: min(100%, 56.35rem);
          height: 35rem;
        }

        /* ── Cursor badges ── */
        .solutions-cursor {
          position: absolute;
          z-index: 5;
          height: auto;
          transform: scale(0.8);
          opacity: 1;
          transition:
            transform 220ms ease,
            opacity 220ms ease,
            translate 280ms ease;
        }

        .solutions-cursor.is-active {
          transform: scale(1);
          animation: solutions-cursor-float 3.2s ease-in-out 0.3s infinite;
        }

        .solutions-cursor--product {
          top: -1.75rem;
          left: 5%;
          width: 14.7rem;
        }

        .solutions-cursor--content {
          bottom: 1.2rem;
          left: -6%;
          width: 13.85rem;
        }

        .solutions-cursor--brand {
          top: -2.1rem;
          right: -8%;
          width: 13.25rem;
        }

        .solutions-cursor--pr {
          right: -7.5%;
          bottom: 2rem;
          width: 16.75rem;
        }

        .solutions-cursor--performance {
          bottom: -1.45rem;
          left: 50%;
          width: 16.56rem;
          transform: translateX(-4%) scale(0.8);
        }

        .solutions-cursor--performance.is-active {
          transform: translateX(-4%) scale(1);
          animation: solutions-cursor-float 3.2s ease-in-out 0.3s infinite;
        }

        .solutions-cursor--field {
          bottom: -4.5rem;
          left: 12%;
          width: 13.75rem;
        }

        /* ── Portrait cross-fade ── */
        .solutions-portrait {
          position: absolute;
          bottom: 0;
          left: 50%;
          z-index: 1;
          width: min(105%, 59.35rem);
          height: auto;
          transform: translateX(-50%);
          opacity: 0;
          transition: opacity 320ms ease;
        }

        .solutions-portrait.is-active {
          opacity: 1;
        }

        /* ── Grid marks & dots ── */
        .solutions-grid-mark {
          position: absolute;
          z-index: 2;
          background-image:
            linear-gradient(
              color-mix(in srgb, var(--solutions-accent) 70%, transparent) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              color-mix(in srgb, var(--solutions-accent) 70%, transparent) 1px,
              transparent 1px
            );
          background-size: 0.625rem 0.625rem;
          opacity: 0.45;
        }

        .solutions-grid-mark--one {
          top: 9rem;
          left: 7%;
          width: 1.45rem;
          height: 2.25rem;
        }

        .solutions-grid-mark--two {
          top: 12.25rem;
          left: 18%;
          width: 3rem;
          height: 3rem;
        }

        .solutions-grid-mark--three {
          top: 11.4rem;
          right: 12%;
          width: 2.55rem;
          height: 2.55rem;
        }

        .solutions-grid-mark--four {
          right: 17%;
          bottom: 5.15rem;
          width: 2.75rem;
          height: 3.1rem;
        }

        .solutions-dot {
          position: absolute;
          z-index: 2;
          width: 0.38rem;
          height: 0.38rem;
          border-radius: 999px;
          background: #5b1f63;
          box-shadow:
            1.25rem 0 0 #5b1f63,
            2.5rem 0 0 #5b1f63,
            0 1.25rem 0 #5b1f63,
            1.25rem 1.25rem 0 #5b1f63,
            2.5rem 1.25rem 0 #5b1f63,
            2.5rem 2.5rem 0 #5b1f63;
          opacity: 0.92;
        }

        .solutions-dot--one {
          top: 17.5rem;
          left: 33%;
        }

        .solutions-dot--two {
          right: 26%;
          bottom: 6.3rem;
        }

        /* ── Top card (animates on role switch via key remount) ── */
        .solutions-top-card {
          position: absolute;
          top: 1.5rem;
          left: 50%;
          z-index: 4;
          width: min(20.75rem, calc(100% - 2rem));
          transform: translateX(-50%);
          background: var(--solutions-soft);
          padding: 1.15rem 1.25rem 0.95rem;
          text-align: center;
          animation: solutions-swap-in 300ms ease both;
        }

        .solutions-top-card::after {
          content: "";
          position: absolute;
          right: 0;
          bottom: 0;
          left: 0;
          height: 1px;
          background: color-mix(in srgb, var(--solutions-accent) 65%, transparent);
        }

        .solutions-top-card-title {
          margin: 0;
          font-size: clamp(1.15rem, 0.9rem + 0.7vw, 1.7rem);
          font-weight: 700;
          line-height: 1.18;
          letter-spacing: -0.02em;
          text-wrap: balance;
        }

        .solutions-top-card-link {
          margin-top: 0.75rem;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: "ABC ROM Mono", "Courier New", monospace;
          font-size: 0.9rem;
          font-weight: 450;
          color: #00063d;
          text-decoration: none;
        }

        .solutions-top-card-link:hover {
          text-decoration: underline;
          text-underline-offset: 0.12em;
        }

        /* ── Use-case card (animates on role switch via key remount) ── */
        .solutions-use-case-card {
          position: absolute;
          bottom: 0.75rem;
          left: 6.2rem;
          z-index: 4;
          width: min(20rem, calc(100% - 2rem));
          background: #f9f9f9;
          padding: 0.9rem 1rem 0.8rem;
          box-shadow: 0 0 0 1px rgba(0, 6, 61, 0.04);
          animation: solutions-swap-in 300ms ease 80ms both;
        }

        .solutions-use-case-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .solutions-use-case-mark {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 1.2rem;
          height: 1.2rem;
          background: color-mix(in srgb, var(--solutions-accent) 24%, white);
          color: var(--solutions-accent);
        }

        .solutions-use-case-pill {
          margin-left: auto;
          border-radius: 999px;
          background: #d7e3b8;
          padding: 0.2rem 0.5rem;
          font-size: 0.78rem;
          font-weight: 500;
          line-height: 1;
          color: #7b7f4f;
        }

        .solutions-use-case-title {
          margin: 0.5rem 0 0;
          font-family: Feature, Georgia, serif;
          font-size: clamp(1.8rem, 1.45rem + 0.65vw, 2.2rem);
          font-weight: 450;
          line-height: 0.98;
          letter-spacing: -0.03em;
        }

        .solutions-use-case-body {
          margin: 0.55rem 0 0;
          font-size: 0.95rem;
          line-height: 1.3;
          letter-spacing: -0.01em;
        }

        .solutions-use-case-footer {
          margin-top: 0.7rem;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.94rem;
          line-height: 1;
          color: #4d567d;
        }

        .solutions-use-case-footer::before {
          content: "";
          display: block;
          width: 0.8rem;
          height: 0.8rem;
          border-radius: 999px;
          border: 1px solid #b6bccf;
        }

        @media (max-width: 1024px) {
          .solutions-stage {
            width: min(100%, 48rem);
            height: 28rem;
          }

          .solutions-cursor--product {
            left: 1%;
          }

          .solutions-cursor--brand {
            right: -5%;
          }

          .solutions-use-case-card {
            left: 2rem;
          }
        }

        @media (max-width: 767px) {
          .solutions-heading {
            max-width: 8.8ch;
            font-size: clamp(2.9rem, 2.1rem + 3vw, 4.1rem);
          }

          .solutions-intro {
            max-width: 22rem;
            font-size: 0.95rem;
          }

          .solutions-pills {
            margin-top: 1.8rem;
            gap: 0.45rem;
          }

          .solutions-pill {
            font-size: 0.98rem;
            line-height: 1.1;
          }

          .solutions-stage {
            width: min(100%, 22.375rem);
            height: 21rem;
            margin-top: 2rem;
          }

          .solutions-top-card {
            top: 1rem;
            width: min(15rem, calc(100% - 2rem));
            padding: 0.75rem 0.8rem 0.72rem;
          }

          .solutions-top-card-title {
            font-size: 1rem;
          }

          .solutions-top-card-link {
            margin-top: 0.5rem;
            font-size: 0.7rem;
          }

          .solutions-portrait {
            width: 24.75rem;
            bottom: 0.25rem;
          }

          .solutions-grid-mark--one {
            top: 10rem;
            left: 2%;
          }

          .solutions-grid-mark--two {
            top: 12.5rem;
            left: 11%;
          }

          .solutions-grid-mark--three {
            top: 12rem;
            right: 6%;
          }

          .solutions-grid-mark--four {
            right: 14%;
            bottom: 4rem;
          }

          .solutions-dot--one {
            top: 15rem;
            left: 39%;
          }

          .solutions-dot--two {
            right: 23%;
            bottom: 4rem;
          }

          .solutions-use-case-card {
            bottom: 0.15rem;
            left: 0.5rem;
            width: 13.5rem;
            padding: 0.7rem 0.75rem;
          }

          .solutions-use-case-title {
            font-size: 1.35rem;
          }

          .solutions-use-case-body,
          .solutions-use-case-footer {
            font-size: 0.82rem;
          }

          .solutions-cursor {
            width: 7rem;
          }

          .solutions-cursor--product,
          .solutions-cursor--brand {
            display: none;
          }

          .solutions-cursor--product {
            top: 3.55rem;
            left: -4.5rem;
          }

          .solutions-cursor--content {
            bottom: 0.9rem;
            left: 7.35rem;
          }

          .solutions-cursor--brand {
            top: 4.4rem;
            right: -4.8rem;
          }

          .solutions-cursor--pr {
            right: 0.15rem;
            bottom: 3.6rem;
            width: 8rem;
          }

          .solutions-cursor--performance {
            right: 0.35rem;
            bottom: 0.2rem;
            left: auto;
            width: 8.25rem;
            transform: scale(0.8);
          }

          .solutions-cursor--performance.is-active {
            transform: scale(1);
            animation: solutions-cursor-float 3.2s ease-in-out 0.3s infinite;
          }

          .solutions-cursor--field {
            bottom: -0.05rem;
            left: 0;
          }
        }
      `}</style>
      <section ref={sectionRef} className="solutions-section">
        <div className="jasper-container">
          <div className="solutions-header">
            <p className="solutions-eyebrow">
              <span>Solutions for every marketer</span>
            </p>
            <h2 className="solutions-heading">
              Marketing runs on content. Jasper automates how it’s made.
            </h2>
            <p className="solutions-intro">
              From SEO to personalization, localization to campaign creation,
              Jasper provides the building blocks for every marketer to create,
              automate, and scale with confidence.
            </p>
          </div>

          <div
            aria-label="Marketing role solutions"
            className="solutions-pills"
            role="toolbar"
          >
            {SOLUTIONS.map((solution) => {
              const isActive = solution.key === activeRole;

              return (
                <button
                  key={solution.key}
                  aria-pressed={isActive}
                  className={`solutions-pill${isActive ? " is-active" : ""}`}
                  style={
                    {
                      "--solutions-accent": solution.accent,
                      "--solutions-accent-text": solution.accentText,
                    } as React.CSSProperties
                  }
                  type="button"
                  onClick={() => {
                    startTransition(() => {
                      setActiveRole(solution.key);
                    });
                  }}
                >
                  {solution.label}
                </button>
              );
            })}
          </div>

          <div
            className="solutions-stage"
            style={
              {
                "--solutions-accent": activeSolution.accent,
                "--solutions-accent-text": activeSolution.accentText,
                "--solutions-soft": activeSolution.soft,
              } as React.CSSProperties
            }
          >
            {/* All cursor badges — always rendered, scale transition on active */}
            {SOLUTIONS.map((solution) => (
              <Image
                key={solution.key}
                alt={solution.cursorAlt}
                className={`solutions-cursor ${CURSOR_CLASSES[solution.key]}${
                  solution.key === activeRole ? " is-active" : ""
                }`}
                height={120}
                src={solution.cursor}
                width={solution.key === "PR" ? 536 : solution.key === "Performance" ? 534 : 442}
              />
            ))}

            {/* All portraits — always rendered, cross-fade via opacity transition */}
            {SOLUTIONS.map((solution) => (
              <Image
                key={solution.key}
                alt={solution.portraitAlt}
                className={`solutions-portrait${solution.key === activeRole ? " is-active" : ""}`}
                height={830}
                priority={solution.key === "Performance"}
                src={solution.portrait}
                width={1642}
              />
            ))}

            {/* Static decorative elements — never remount */}
            <div className="solutions-grid-mark solutions-grid-mark--one" />
            <div className="solutions-grid-mark solutions-grid-mark--two" />
            <div className="solutions-grid-mark solutions-grid-mark--three" />
            <div className="solutions-grid-mark solutions-grid-mark--four" />
            <div className="solutions-dot solutions-dot--one" />
            <div className="solutions-dot solutions-dot--two" />

            {/* Top card — key causes remount → triggers swap-in animation */}
            <div className="solutions-top-card" key={activeRole + "-top"}>
              <p className="solutions-top-card-title">{activeSolution.headline}</p>
              <Link
                className="solutions-top-card-link"
                href={activeSolution.href}
              >
                {activeSolution.cta}
                <ArrowRightIcon aria-hidden="true" height={12} width={12} />
              </Link>
            </div>

            {/* Use-case card — key causes remount → triggers swap-in animation */}
            <div className="solutions-use-case-card" key={activeRole + "-uc"}>
              <div className="solutions-use-case-head">
                <span className="solutions-use-case-mark">
                  <ArrowRightIcon aria-hidden="true" height={11} width={11} />
                </span>
                <span className="solutions-use-case-pill">Popular</span>
              </div>
              <p className="solutions-use-case-title">
                {activeSolution.useCaseTitle}
              </p>
              <p className="solutions-use-case-body">
                {activeSolution.useCaseBody}
              </p>
              <div className="solutions-use-case-footer">
                {activeSolution.footer}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
