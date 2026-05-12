"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowRightLargeIcon } from "@/components/icons";

type StoryVariant = "green" | "blue" | "pink" | "yellow";

interface StoryStatCard {
  kind: "stat";
  variant: StoryVariant;
  stat?: string;
  label: string;
  logo: string;
  logoAlt: string;
  href?: string;
  linkLabel?: string;
}

interface StoryTestimonialCard {
  kind: "testimonial";
  quote: string;
  name: string;
  title: string;
  photo: string;
  logo: string;
  logoAlt: string;
}

type StoryCard = StoryStatCard | StoryTestimonialCard;

const STORY_CARDS: StoryCard[] = [
  {
    kind: "stat",
    variant: "green",
    stat: "10,000+",
    label: "hours saved annually",
    logo: "/images/story-cushman.svg",
    logoAlt: "Cushman & Wakefield",
    href: "/case-studies/cushman-wakefield",
    linkLabel: "Case Studies - Cushman & Wakefield",
  },
  {
    kind: "stat",
    variant: "blue",
    label: "Compliant, high-quality, and localized marketing content at scale",
    logo: "/images/story-opella.svg",
    logoAlt: "Opella",
  },
  {
    kind: "testimonial",
    quote:
      "Thrilled to be on Jasper’s Customer Advisory Board. It’s not just about efficiency gains, it’s about augmenting human creativity, scaling expertise, and unlocking new ways to engage customers and drive business outcomes.",
    name: "Peter So",
    title: "VP of Digital Innovation",
    photo: "/images/testimonial-peter-so.avif",
    logo: "/images/story-pgim.svg",
    logoAlt: "PGIM",
  },
  {
    kind: "testimonial",
    quote:
      "Our marketing teams have cracked the code of using Jasper as an agentic partner in our day-to-day lives, transforming how we work, collaborate and evolve as an organization.",
    name: "Elaina Shekhter",
    title: "Chief Marketing & Strategy Officer",
    photo: "/images/testimonial-elaina.avif",
    logo: "/images/story-epam.svg",
    logoAlt: "EPAM",
  },
  {
    kind: "stat",
    variant: "pink",
    stat: "60%",
    label: "of SEO now automated with Jasper",
    logo: "/images/story-anthropologie.svg",
    logoAlt: "Anthropologie",
  },
  {
    kind: "stat",
    variant: "yellow",
    stat: "7,500",
    label: "product descriptions written by Jasper in 24 hours",
    logo: "/images/story-adidas.svg",
    logoAlt: "Adidas",
    href: "/webinars/revolutionizing-retail-how-adidas-utilizes-ai-for-success",
    linkLabel: "Adidas uses AI",
  },
  {
    kind: "stat",
    variant: "blue",
    stat: "3x",
    label: "content production",
    logo: "/images/story-avery.svg",
    logoAlt: "Avery Dennison",
  },
  {
    kind: "stat",
    variant: "green",
    stat: "Time-to-market",
    label: "Faster end-to-end campaigns",
    logo: "/images/story-ulta.svg",
    logoAlt: "Ulta Beauty",
  },
  {
    kind: "testimonial",
    quote:
      "Jasper has the potential to fundamentally transform the way marketing teams operate by boosting efficiency, accelerating execution, and delivering high-quality campaigns faster.",
    name: "Bryan Olshock",
    title: "Chief Marketing Officer",
    photo: "/images/testimonial-bryan.avif",
    logo: "/images/story-servicetitan.svg",
    logoAlt: "ServiceTitan",
  },
];

const STAT_VARIANTS: Record<StoryVariant, string> = {
  green: "stories-card--green",
  blue: "stories-card--blue",
  pink: "stories-card--pink",
  yellow: "stories-card--yellow",
};

function StoryStat({
  card,
  index,
}: {
  card: StoryStatCard;
  index: number;
}) {
  const content = (
    <article
      className={`stories-card stories-card--stat ${STAT_VARIANTS[card.variant]}`}
      data-story-index={index}
    >
      <div className="stories-card-body">
        {card.linkLabel ? (
          <p className="stories-card-link-label">{card.linkLabel}</p>
        ) : null}
        {card.stat ? <p className="stories-card-stat">{card.stat}</p> : null}
        <p className="stories-card-copy">{card.label}</p>
      </div>
      <div className="stories-card-footer">
        <Image
          src={card.logo}
          alt={card.logoAlt}
          width={136}
          height={28}
          className="stories-card-logo"
          sizes="(max-width: 767px) 120px, 136px"
        />
        {card.href ? (
          <span className="stories-card-arrow" aria-hidden="true">
            <ArrowRightLargeIcon width={18} height={18} />
          </span>
        ) : null}
      </div>
    </article>
  );

  if (!card.href) {
    return content;
  }

  return (
    <Link
      href={card.href}
      className="stories-card-link"
      aria-label={card.linkLabel}
    >
      {content}
    </Link>
  );
}

function StoryTestimonial({
  card,
  index,
}: {
  card: StoryTestimonialCard;
  index: number;
}) {
  return (
    <article
      className="stories-card stories-card--testimonial"
      data-story-index={index}
    >
      <div className="stories-testimonial-media">
        <Image
          src={card.photo}
          alt={card.name}
          fill
          className="stories-testimonial-photo"
          sizes="(max-width: 767px) 100vw, (max-width: 1100px) 40vw, 227px"
        />
      </div>
      <div className="stories-testimonial-body">
        <div className="stories-testimonial-meta">
          <div>
            <p className="stories-testimonial-name">{card.name}</p>
            <p className="stories-testimonial-title">{card.title}</p>
          </div>
          <Image
            src={card.logo}
            alt={card.logoAlt}
            width={118}
            height={28}
            className="stories-testimonial-logo"
            sizes="118px"
          />
        </div>
        <p className="stories-testimonial-quote">“{card.quote}”</p>
      </div>
    </article>
  );
}

export function StoriesSection() {
  return (
    <>
      <style>{`
        .stories-section {
          padding-top: clamp(4rem, 3.14rem + 4.29vw, 7rem);
          padding-bottom: clamp(4rem, 3.14rem + 4.29vw, 7rem);
          background: #ffffff;
        }

        .stories-shell {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .stories-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          text-align: center;
          max-width: 44.75rem;
          margin-inline: auto;
        }

        .stories-eyebrow {
          font-family: "ABC ROM", Arial, sans-serif;
          font-size: 0.875rem;
          font-weight: 500;
          line-height: 1.15;
          letter-spacing: -0.01em;
          color: #00063d;
        }

        .stories-heading {
          font-family: Feature, Georgia, serif;
          font-size: clamp(2.5rem, 1.53rem + 3.86vw, 5rem);
          font-weight: 450;
          line-height: 1;
          letter-spacing: -0.03em;
          color: #00063d;
          max-width: 9ch;
        }

        .stories-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          min-height: 2.875rem;
          padding: 0.875rem 1.35rem;
          border-radius: 999px;
          background: #00063d;
          color: #ffffff;
          font-family: "ABC ROM", Arial, sans-serif;
          font-size: 1rem;
          font-weight: 450;
          line-height: 1;
          text-decoration: none;
          transition: transform 0.18s ease, background-color 0.18s ease;
        }

        .stories-cta:hover {
          background: #0011a7;
          transform: translateY(-1px);
        }

        .stories-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
        }

        .stories-card-link {
          display: block;
          color: inherit;
          text-decoration: none;
        }

        .stories-card {
          border-radius: 1.75rem;
          overflow: hidden;
          min-height: 16.6875rem;
        }

        .stories-card--stat {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.5rem;
          min-height: 16.6875rem;
          padding: 1.5rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          box-shadow: inset 0 0 0 1px rgba(0, 6, 61, 0.04);
        }

        .stories-card-link:hover .stories-card--stat {
          transform: translateY(-2px);
          box-shadow: 0 18px 40px rgba(0, 6, 61, 0.09);
        }

        .stories-card-link:hover .stories-card-arrow {
          transform: scale(1.15);
        }

        .stories-card--green {
          background: #e6ffd9;
          color: #103a00;
        }

        .stories-card--blue {
          background: #ceebff;
          color: #00063d;
        }

        .stories-card--pink {
          background: #ffe6f3;
          color: #5a003c;
        }

        .stories-card--yellow {
          background: #fffbb7;
          color: #00063d;
        }

        .stories-card-body {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .stories-card-link-label {
          font-family: "ABC ROM", Arial, sans-serif;
          font-size: 0.8125rem;
          font-weight: 500;
          line-height: 1.2;
          letter-spacing: -0.01em;
          opacity: 0.82;
        }

        .stories-card-stat {
          font-family: Feature, Georgia, serif;
          font-size: clamp(2.4rem, 2.1rem + 0.7vw, 3.1rem);
          font-weight: 450;
          line-height: 0.95;
          letter-spacing: -0.04em;
        }

        .stories-card-copy {
          font-family: "ABC ROM", Arial, sans-serif;
          font-size: 1.125rem;
          font-weight: 450;
          line-height: 1.22;
          letter-spacing: -0.02em;
          max-width: 14ch;
        }

        .stories-card-footer {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1rem;
        }

        .stories-card-logo {
          width: auto;
          height: 1.5rem;
          object-fit: contain;
          max-width: 8.5rem;
        }

        .stories-card-arrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.18s ease;
        }

        .stories-card--testimonial {
          display: grid;
          grid-template-columns: minmax(13rem, 14.1875rem) minmax(0, 1fr);
          grid-column: span 2;
          gap: 1rem;
          background: #f9f9f9;
          padding: 0.75rem;
          min-height: 16.6875rem;
        }

        .stories-testimonial-media {
          position: relative;
          min-height: 15.1875rem;
          border-radius: 1.25rem;
          overflow: hidden;
          background: #ececed;
        }

        .stories-testimonial-photo {
          object-fit: cover;
        }

        .stories-testimonial-body {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.5rem;
          padding: 0.75rem 0.25rem 0.5rem 0;
        }

        .stories-testimonial-meta {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
        }

        .stories-testimonial-name {
          font-family: "ABC ROM", Arial, sans-serif;
          font-size: 1rem;
          font-weight: 500;
          line-height: 1.1;
          color: #00063d;
        }

        .stories-testimonial-title {
          margin-top: 0.35rem;
          font-family: "ABC ROM", Arial, sans-serif;
          font-size: 0.875rem;
          font-weight: 450;
          line-height: 1.25;
          color: rgba(0, 6, 61, 0.7);
          max-width: 18ch;
        }

        .stories-testimonial-logo {
          width: auto;
          height: 1.25rem;
          object-fit: contain;
          flex-shrink: 0;
        }

        .stories-testimonial-quote {
          font-family: Feature, Georgia, serif;
          font-size: clamp(1.35rem, 1.2rem + 0.25vw, 1.5rem);
          font-weight: 450;
          line-height: 1.08;
          letter-spacing: -0.025em;
          color: #00063d;
        }

        @media (max-width: 1100px) {
          .stories-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .stories-card--testimonial {
            grid-column: span 2;
          }
        }

        @media (max-width: 767px) {
          .stories-shell {
            gap: 1.75rem;
          }

          .stories-header {
            align-items: flex-start;
            text-align: left;
            margin-inline: 0;
          }

          .stories-heading {
            max-width: 8.5ch;
          }

          .stories-grid {
            grid-template-columns: minmax(0, 1fr);
          }

          .stories-card,
          .stories-card--testimonial {
            min-height: unset;
          }

          .stories-card--stat {
            min-height: 11.6875rem;
            padding: 1.375rem;
          }

          .stories-card-copy {
            max-width: none;
          }

          .stories-card--testimonial {
            grid-template-columns: minmax(0, 1fr);
            grid-column: span 1;
            padding: 0.75rem;
          }

          .stories-testimonial-media {
            min-height: 18rem;
          }

          .stories-testimonial-body {
            padding: 0.25rem 0.25rem 0.5rem;
          }

          .stories-testimonial-meta {
            flex-direction: column;
            align-items: flex-start;
          }

          .stories-testimonial-quote {
            font-size: 1.5rem;
            line-height: 1.04;
          }
        }
      `}</style>
      <section className="stories-section">
        <div className="jasper-container">
          <div className="stories-shell">
            <header className="stories-header">
              <p className="stories-eyebrow">Customer Stories</p>
              <h2 className="stories-heading">Proven strategies, real results</h2>
              <Link className="stories-cta" href="/customer-stories">
                Explore Customer Stories
                <ArrowRightIcon width={12} height={12} />
              </Link>
            </header>

            <div className="stories-grid">
              {STORY_CARDS.map((card, index) =>
                card.kind === "testimonial" ? (
                  <StoryTestimonial key={`${card.name}-${index}`} card={card} index={index} />
                ) : (
                  <StoryStat key={`${card.logoAlt}-${index}`} card={card} index={index} />
                ),
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
