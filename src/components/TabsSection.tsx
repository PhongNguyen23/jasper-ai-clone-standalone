"use client";

import Image from "next/image";
import Link from "next/link";
import {
  type CSSProperties,
  useEffect,
  useRef,
  useState,
} from "react";
import { ArrowRightLargeIcon } from "@/components/icons";

type TabVariant = {
  background: string;
  border: string;
  accent: string;
};

type TabItem = {
  heading: string;
  body: string;
  cta: string;
  href: string;
  image: string;
  alt: string;
  variant: TabVariant;
};

const TABS: TabItem[] = [
  {
    heading: "Automate every step of the content lifecycle",
    body: "With Content Pipelines, Jasper connects your data, strategy, and creative process into an automated system that delivers on-brand assets — from idea to publication — without the busywork.",
    cta: "Explore Content Pipelines",
    href: "/content-pipelines",
    image: "/images/platform-canvas.avif",
    alt: "Illustration showing three content types: Blog Post labeled by a smiling woman as Content Marketer, Press Release labeled by a smiling woman as PR Manager, and a pop-up with SEO tasks labeled by a smiling man as Digital Marketer.",
    variant: {
      background: "#fff7f5",
      border: "#ffb3a3",
      accent: "#fa4028",
    },
  },
  {
    heading: "Scale campaigns and performance",
    body: "From SEO and personalization to global campaigns and ecommerce, Jasper helps teams launch more — and better — content, faster. Build once, deploy everywhere, and measure impact in real time.",
    cta: "Explore Agents",
    href: "/agents",
    image: "/images/platform-agents.avif",
    alt: "Dashboard showing high volume and long tail keyword opportunities with volume and difficulty scores, alongside an active optimization agent panel.",
    variant: {
      background: "#eef8ff",
      border: "#81cbff",
      accent: "#0043d3",
    },
  },
  {
    heading: "Keep your brand voice consistent, everywhere",
    body: "Jasper’s IQ layer brings your brand guidelines, tone, and messaging into every asset, ensuring authenticity and alignment — no matter who’s creating.",
    cta: "Explore Jasper IQ",
    href: "/jasper-iq",
    image: "/images/platform-bv.avif",
    alt: "User interface showing the Brand Voice section with a dropdown menu listing voice options like Lexibee mascot, Instagram, and TikTok, with a hand cursor selecting Lexibee mascot. Next to it is a message from Lexibee, a bee mascot, introducing itself as a fun and cheeky language learning guide.",
    variant: {
      background: "#fff2fb",
      border: "#ff99db",
      accent: "#ff66cc",
    },
  },
  {
    heading: "Empower every marketer with automation",
    body: "With intuitive tools like Studio and Grid, anyone can design and run automations that scale content creation. No technical setup. No prompt engineering. Just faster marketing that works.",
    cta: "Explore Jasper Grid",
    href: "/grid",
    image: "/images/platform-grid.avif",
    alt: "Interface of an AEO-Optimized Blogs tool showing a table with blog titles and content, and a side panel for an AEO/GEO/SEO Rewriter with options to select brand voice, audience, content to optimize, keywords, and an Add App button.",
    variant: {
      background: "#f4ffe9",
      border: "#96ff6f",
      accent: "#2a7c12",
    },
  },
  {
    heading: "Built for scale, backed by experts",
    body: "Jasper’s Customer Success team and community of Content Engineers help you design smarter workflows, optimize your pipelines, and scale transformation across your org. You’re not just adopting AI — you’re building a better way to work.",
    cta: "Explore Customer Success",
    href: "/customer-success",
    image: "/images/platform-cs.avif",
    alt: "Virtual team training interface showing Customer Success with two participant photos and Jasper Basics module with checkmarked topics: Audiences, Brand Voice, Style Guide, Knowledge, and buttons for mute, video off, and End Call.",
    variant: {
      background: "#fffde7",
      border: "#fff133",
      accent: "#8a7400",
    },
  },
];

const AUTO_ADVANCE_MS = 5200;

export function TabsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [progressSeed, setProgressSeed] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const handleTabChange = (index: number) => {
    setActiveTab(index);
    setProgressSeed((seed) => seed + 1);
  };

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting && entry.intersectionRatio > 0.35);
      },
      {
        threshold: [0.2, 0.35, 0.6],
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;

    const timeout = window.setTimeout(() => {
      setActiveTab((currentTab) => (currentTab + 1) % TABS.length);
      setProgressSeed((seed) => seed + 1);
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timeout);
  }, [activeTab, isInView]);

  const activeVariant = TABS[activeTab].variant;

  return (
    <>
      <style>{`
        @keyframes tabs-progress-fill {
          from {
            transform: scaleX(0);
          }

          to {
            transform: scaleX(1);
          }
        }

        .tabs-section {
          background: #ffffff;
          padding-block: clamp(7rem, 6.1429rem + 4.2857vw, 10rem);
        }

        .tabs-stage {
          --tabs-visual-width: 33.7rem;
          --tabs-column-gap: clamp(3rem, 1.2rem + 2vw, 5rem);
          position: relative;
          min-height: 48rem;
          color: #00063d;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(25rem, var(--tabs-visual-width));
          column-gap: var(--tabs-column-gap);
          align-items: start;
        }

        .tabs-main {
          position: relative;
          min-width: 0;
          z-index: 1;
        }

        .tabs-grid {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image:
            linear-gradient(to right, transparent 0, transparent calc(50% - 1px), var(--tabs-border) calc(50% - 1px), var(--tabs-border) 50%, transparent 50%, transparent 100%),
            repeating-linear-gradient(to right, transparent 0, transparent calc(20% - 1px), var(--tabs-border) calc(20% - 1px), var(--tabs-border) 20%);
          opacity: 0.72;
        }

        .tabs-header {
          position: relative;
          z-index: 1;
          max-width: 40rem;
          margin-bottom: clamp(2.5rem, 2rem + 1vw, 3.5rem);
          grid-column: 1;
        }

        .tabs-header::before {
          content: "";
          position: absolute;
          inset: -1.5rem -2.5rem -2rem -0.75rem;
          background: #ffffff;
          z-index: -1;
        }

        .tabs-heading {
          font-family: Feature, Georgia, serif;
          font-size: clamp(2.75rem, 2.2143rem + 2.6786vw, 3.375rem);
          line-height: 1.05;
          letter-spacing: -0.03em;
          font-weight: 450;
          margin: 0;
        }

        .tabs-intro {
          margin: 1.45rem 0 0;
          max-width: 32rem;
          font-family: "ABC ROM", Arial, sans-serif;
          font-size: 1rem;
          line-height: 1.4;
          font-weight: 450;
          color: #00063d;
        }

        .tabs-visual-wrap {
          position: sticky;
          top: calc(var(--nav-height, 80px) + 30px);
          grid-column: 2;
          justify-self: end;
          width: 100%;
          height: 38.65rem;
          overflow: hidden;
          pointer-events: none;
          z-index: 3;
        }

        .tabs-visual {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 320ms ease;
        }

        .tabs-visual.is-active {
          opacity: 1;
        }

        .tabs-rows {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          border-bottom: 1px solid var(--tabs-border);
          width: calc(100% + var(--tabs-visual-width) + var(--tabs-column-gap));
        }

        .tabs-row {
          position: relative;
          border-bottom: 1px solid var(--tabs-border);
          cursor: pointer;
          transition: background-color 220ms ease, border-color 220ms ease;
          outline: none;
        }

        .tabs-row:first-child {
          border-top: 1px solid var(--tabs-border);
        }

        .tabs-row.is-active {
          background: var(--tabs-surface);
        }

        .tabs-row-content {
          width: min(100%, 42rem);
          padding: 0;
          transition: padding 220ms ease;
        }

        .tabs-row.is-active .tabs-row-content {
          padding: 0.75rem 0 1.2rem 0.75rem;
        }

        .tabs-row-title {
          margin: 0;
          font-family: Feature, Georgia, serif;
          font-size: 1.5rem;
          line-height: 1.1;
          letter-spacing: -0.02em;
          font-weight: 450;
          color: #00063d;
        }

        .tabs-row-title-wrap {
          min-height: 4rem;
          display: flex;
          align-items: center;
        }

        .tabs-row:not(.is-active) .tabs-row-title-wrap {
          min-height: 4.0625rem;
        }

        .tabs-row-details {
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 260ms ease, opacity 220ms ease, padding-top 220ms ease;
          padding-top: 0;
        }

        .tabs-row.is-active .tabs-row-details {
          max-height: 18rem;
          opacity: 1;
          padding-top: 1rem;
        }

        .tabs-row-body {
          margin: 0 0 1rem;
          font-family: "ABC ROM", Arial, sans-serif;
          font-size: 1rem;
          line-height: 1.4;
          font-weight: 450;
          color: #00063d;
          max-width: 42rem;
        }

        .tabs-row-link {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: "ABC ROM", Arial, sans-serif;
          font-size: 0.875rem;
          line-height: 1;
          font-weight: 500;
          text-decoration: none;
          color: var(--tabs-accent);
          transition: opacity 180ms ease;
        }

        .tabs-row-link:hover {
          opacity: 0.75;
        }

        .tabs-row-progress {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 2px;
          transform-origin: left center;
          transform: scaleX(0);
          background: var(--tabs-accent);
        }

        .tabs-row-progress.is-animating {
          animation: tabs-progress-fill var(--tabs-duration, 5200ms) linear forwards;
        }

        .tabs-mobile-visual {
          display: none;
        }

        @media (max-width: 1100px) {
          .tabs-stage {
            min-height: unset;
            display: block;
          }

          .tabs-main {
            min-width: auto;
          }

          .tabs-grid {
            display: none;
          }

          .tabs-header {
            max-width: none;
            margin-bottom: 2.5rem;
          }

          .tabs-header::before {
            display: none;
          }

          .tabs-visual-wrap {
            position: relative;
            top: auto;
            width: 100%;
            height: auto;
            aspect-ratio: 1.24 / 1;
            margin-bottom: 2.5rem;
            pointer-events: auto;
            grid-column: auto;
            grid-row: auto;
          }

          .tabs-rows {
            border-bottom: none;
            width: 100%;
          }

          .tabs-row-title-wrap,
          .tabs-row:not(.is-active) .tabs-row-title-wrap {
            min-height: 0;
            padding-block: 1.25rem;
          }

          .tabs-row-content {
            width: 100%;
          }

          .tabs-row.is-active .tabs-row-content {
            padding: 0.75rem 0 1rem;
          }
        }

        @media (max-width: 640px) {
          .tabs-section {
            padding-block: 5rem;
          }

          .tabs-heading {
            font-size: clamp(2.4rem, 1.95rem + 2.25vw, 2.9rem);
          }

          .tabs-visual-wrap {
            display: none;
          }

          .tabs-mobile-visual {
            display: block;
            position: relative;
            aspect-ratio: 1.24 / 1;
            margin-bottom: 1rem;
            overflow: hidden;
          }

          .tabs-row-title {
            font-size: 2rem;
            line-height: 0.98;
          }

          .tabs-row-body {
            font-size: 0.975rem;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="tabs-section"
        style={
          {
            "--tabs-surface": activeVariant.background,
            "--tabs-border": activeVariant.border,
            "--tabs-accent": activeVariant.accent,
          } as CSSProperties
        }
      >
        <div className="jasper-container">
          <div className="tabs-stage">
            <div className="tabs-grid" aria-hidden="true" />

            <div className="tabs-main">
              <div className="tabs-header">
                <h2 className="tabs-heading">
                  Why modern marketing teams choose Jasper
                </h2>
                <p className="tabs-intro">
                  Give your team the tools to move faster, stay on brand, and
                  scale content across every channel and market.
                </p>
              </div>

              <div
                className="tabs-rows"
                role="tablist"
                aria-label="Jasper use cases"
              >
                {TABS.map((tab, index) => {
                  const isActive = index === activeTab;

                  return (
                    <div
                      key={tab.heading}
                      role="tab"
                      aria-selected={isActive}
                      tabIndex={0}
                      className={`tabs-row${isActive ? " is-active" : ""}`}
                      onClick={() => handleTabChange(index)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          handleTabChange(index);
                        }
                      }}
                    >
                      <div className="tabs-row-content">
                        <div className="tabs-row-title-wrap">
                          <h3 className="tabs-row-title">{tab.heading}</h3>
                        </div>

                        <div className="tabs-row-details">
                          <div className="tabs-mobile-visual">
                            <Image
                              src={tab.image}
                              alt={tab.alt}
                              fill
                              sizes="100vw"
                              className="object-contain object-left-top"
                            />
                          </div>

                          <p className="tabs-row-body">{tab.body}</p>

                          <Link
                            href={tab.href}
                            className="tabs-row-link"
                            onClick={(event) => event.stopPropagation()}
                          >
                            {tab.cta}
                            <ArrowRightLargeIcon width={13} height={13} />
                          </Link>
                        </div>
                      </div>

                      <div
                        key={`${progressSeed}-${tab.heading}`}
                        className={`tabs-row-progress${isActive && isInView ? " is-animating" : ""}`}
                        style={
                          {
                            "--tabs-duration": `${AUTO_ADVANCE_MS}ms`,
                            background: tab.variant.accent,
                          } as CSSProperties
                        }
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="tabs-visual-wrap" aria-live="polite">
              {TABS.map((tab, index) => (
                <div
                  key={tab.heading}
                  className={`tabs-visual${index === activeTab ? " is-active" : ""}`}
                >
                  <Image
                    src={tab.image}
                    alt={tab.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1100px) 100vw, 540px"
                    className="object-contain object-left-top"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
