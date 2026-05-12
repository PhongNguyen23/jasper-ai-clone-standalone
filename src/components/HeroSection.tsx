import Link from "next/link";
import { Menu } from "lucide-react";
import { ArrowRightIcon, JasperLogo } from "@/components/icons";
import { HeroRiveCanvas } from "@/components/HeroRiveCanvas";

const navItems = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f2f2f3] pt-20 text-[#00063d]">
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_32%,rgba(255,255,255,0.9),transparent_22%),radial-gradient(circle_at_50%_15%,rgba(255,255,255,0.98),transparent_25%),radial-gradient(circle_at_82%_32%,rgba(255,255,255,0.88),transparent_22%),linear-gradient(180deg,rgba(255,255,255,0.54)_0%,rgba(255,255,255,0)_36%,rgba(255,255,255,0.42)_100%)]" />
      </div>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e0e0e1] bg-white/96 backdrop-blur-sm">
        <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-4 md:px-5">
          <Link href="/" aria-label="Jasper.ai Homepage">
            <JasperLogo className="h-auto w-[98px] text-[#fa4028]" />
          </Link>

          <nav className="hidden items-center gap-0 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3 py-2 text-[16px] leading-[22.4px] tracking-[-0.16px] text-[#00063d]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <Link
              href="https://app.jasper.ai/"
              className="text-[16px] leading-[22.4px] tracking-[-0.16px] text-[#00063d]"
            >
              Log In
            </Link>
            <Link
              href="https://app.jasper.ai/auth/signup"
              className="text-[16px] leading-[22.4px] tracking-[-0.16px] text-[#00063d]"
            >
              Free Trial
            </Link>
            <Link
              href="/demo"
              className="inline-flex h-[47.6875px] items-center justify-center border border-[#fa4028] bg-[#fa4028] px-5 text-[16px] leading-4 tracking-[-0.16px] text-white transition-[border-color,color,background-color] duration-150 hover:border-[#801a10] hover:bg-[#801a10] hover:text-[#fffdfc]"
            >
              Get A Demo
            </Link>
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <Link
              href="https://app.jasper.ai/"
              className="text-[16px] leading-[22.4px] tracking-[-0.16px] text-[#00063d]"
            >
              Log In
            </Link>
            <button
              type="button"
              aria-label="Open navigation"
              className="inline-flex h-10 w-10 items-center justify-center text-[#00063d]"
            >
              <Menu className="h-8 w-8" strokeWidth={2.25} />
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-0 pt-[22px] md:px-10 md:pt-[60px]">
        <div className="flex justify-start md:justify-center">
          <div className="flex w-full max-w-[464.90625px] items-center gap-2 bg-white px-1 py-2 md:px-1 md:py-1">
            <div className="bg-[#e6ffd9] px-2 py-2 text-[14px] font-[450] leading-[16.8px] tracking-[-0.14px] text-[#103a00]">
              New research!
            </div>
            <p className="flex-1 text-[14px] font-medium leading-[16.8px] tracking-[-0.14px] text-[#00063d]">
              <span className="font-semibold">The State of AI in Marketing 2026.</span>{" "}
              Download now
            </p>
            <Link
              href="/state-of-ai-marketing-2026"
              className="inline-flex h-6 w-6 items-center justify-center text-[#5eae39]"
              aria-label="New report"
            >
              <ArrowRightIcon width={12} height={12} />
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-8 flex w-full max-w-[1360px] flex-col items-center justify-center gap-6 text-center md:mt-10">
          <h1 className="max-w-[14ch] font-heading text-[40px] leading-[40px] tracking-[-1.2px] text-[#00063d] md:text-[80px] md:leading-[80px] md:tracking-[-2.4px]">
            Put AI agents to work for marketing
          </h1>

          <p className="max-w-[358px] text-[18px] leading-[21.6px] tracking-[-0.18px] text-[#00063d] md:max-w-[577.796875px]">
            Orchestrate intelligent agents to run end-to-end marketing
            workflows{"\u2014"}delivering speed, control, and measurable
            impact.
          </p>

          <div className="flex items-center justify-center gap-3">
            <Link
              href="https://app.jasper.ai/auth/signup"
              className="inline-flex h-[47.6875px] min-w-[164.0625px] items-center justify-center border border-[#00063d] bg-transparent px-5 text-[16px] leading-4 tracking-[-0.16px] text-[#00063d] transition-[border-color,color,background-color] duration-150 hover:bg-[#00063d] hover:text-white"
            >
              Start Free Trial
            </Link>
            <Link
              href="/demo"
              className="inline-flex h-[47.6875px] min-w-[140.75px] items-center justify-center border border-[#fa4028] bg-[#fa4028] px-5 text-[16px] leading-4 tracking-[-0.16px] text-white transition-[border-color,color,background-color] duration-150 hover:border-[#801a10] hover:bg-[#801a10] hover:text-[#fffdfc]"
            >
              Get A Demo
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-8 h-[218px] w-full md:mt-10 md:h-[420px]">
        <HeroRiveCanvas />
      </div>
    </section>
  );
}
