import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

const cards = [
  {
    image: "/images/platform-canvas.avif",
    heading: "Agents",
    description:
      "Purpose-built agents that execute end-to-end marketing workflows.",
    href: "/agents",
    rotation: 1.8,
    cardBg:
      "linear-gradient(180deg, rgba(222,249,198,1) 0%, rgba(240,249,224,1) 100%)",
  },
  {
    image: "/images/platform-agents.avif",
    heading: "Content Pipelines",
    description:
      "A structured workflow system that enables repeatability and scale.",
    href: "/content-pipelines",
    rotation: -3.2,
    cardBg:
      "linear-gradient(180deg, rgba(251,229,224,1) 0%, rgba(252,239,236,1) 100%)",
  },
  {
    image: "/images/platform-bv.avif",
    heading: "Jasper IQ",
    description:
      "Governed marketing decision surface embedding context, rules, and brand logic.",
    href: "/jasper-iq",
    rotation: 2.9,
    cardBg:
      "linear-gradient(180deg, rgba(210,234,255,1) 0%, rgba(225,240,255,1) 100%)",
  },
];

export function PlatformSection() {
  return (
    <section className="bg-white py-[clamp(4rem,3.14rem+4.29vw,7rem)]">
      <div className="jasper-container">
        <div className="mx-auto flex max-w-[822px] flex-col items-center text-center">
          <div className="bg-[#f7ddd6] px-2 py-0.5 font-mono text-[12px] uppercase leading-4 tracking-[0.08em] text-[#00063d]">
            The Jasper Platform
          </div>

          <h2 className="mt-8 font-heading text-[38px] leading-[39.9px] tracking-[-1.14px] text-[#00063d] md:text-[54px] md:leading-[56.7px] md:tracking-[-1.62px]">
            The execution platform for intelligent marketing
          </h2>

          <p className="mt-8 max-w-[822px] text-[16px] leading-[22.4px] tracking-[-0.16px] text-[#00063d]">
            Jasper is the agent workspace built for modern marketing teams.
            With 100+ specialized AI agents and connected content
            pipelines—structured, end-to-end workflows that turn plans into
            live marketing—Jasper transforms strategy into execution, reducing
            operational complexity, strengthening brand control, and driving
            measurable growth across every channel and market.
          </p>

          <Link
            href="/platform"
            className="mt-8 inline-flex h-[45.6875px] items-center justify-center bg-[#00063d] px-6 text-[16px] leading-4 tracking-[-0.16px] text-white transition-colors duration-150 hover:bg-[#00115f]"
          >
            Explore the platform
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:mt-[92px] md:grid-cols-3 md:gap-3">
          {cards.map((card) => (
            <Link
              key={card.heading}
              href={card.href}
              className="group flex min-h-[304px] flex-col overflow-hidden"
              style={{ background: card.cardBg }}
            >
              <div className="px-3 pt-3">
                <h3 className="font-heading text-[38px] leading-[38px] tracking-[-0.76px] text-[#00063d]">
                  {card.heading}
                </h3>
              </div>

              <div className="relative mt-6 aspect-[1.94/1] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.heading}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-150 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-auto flex items-end justify-between gap-4 px-3 pb-3 pt-5">
                <p className="max-w-[280px] text-[16px] leading-6 tracking-[-0.16px] text-[#00063d]">
                  {card.description}
                </p>

                <span className="mb-0.5 inline-flex h-6 w-6 items-center justify-center text-[#00063d] transition-transform duration-150 group-hover:translate-x-0.5">
                  <ArrowRightIcon width={18} height={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
