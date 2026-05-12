import Image from "next/image";
import {
  JasperLogo,
  TwitterXIcon,
  LinkedInIcon,
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "@/components/icons";

const platformLinks = [
  "Agents",
  "Optimization",
  "Personalization",
  "Content Pipelines",
  "AI Studio",
  "Jasper Grid",
  "Canvas",
  "Jasper IQ",
  "Brand Voice",
];

const solutionsByUseCase = ["SEO", "Personalization", "Campaigns", "Lifecycle Marketing"];
const solutionsByRole = [
  "Performance Marketers",
  "Product Marketers",
  "Brand Marketers",
  "Content Marketers",
  "Field Marketers",
  "PR & Comms",
];
const solutionsByIndustry = ["Enterprise", "Agency", "Media & Publishing"];

const resourcesDiscover = [
  "Blog",
  "Customer Stories",
  "Events",
  "Jasper Academy",
  "Become a Partner",
];
const resourcesLearn = ["Courses", "Community", "Foundations"];
const resourcesSupport = ["Knowledge Center", "Contact Support"];

const companyLinks = [
  "About",
  "Newsroom",
  "Careers",
  "Legal",
  "Logos",
  "Browser Extensions",
  "Integrations",
  "Trust Foundation",
];

const quickLinks = ["Pricing", "Enterprise", "Get A Demo", "Log In"];

const socialLinks = [
  { Icon: TwitterXIcon, label: "Twitter / X", href: "#" },
  { Icon: LinkedInIcon, label: "LinkedIn", href: "#" },
  { Icon: FacebookIcon, label: "Facebook", href: "#" },
  { Icon: InstagramIcon, label: "Instagram", href: "#" },
  { Icon: YouTubeIcon, label: "YouTube", href: "#" },
];

const legalLinks = ["Privacy Policy", "Terms of Service", "Legal Center"];

function ColHeading({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-white/50 uppercase tracking-[0.08em] mb-3"
      style={{ fontSize: "12px", fontWeight: 500, fontFamily: '"ABC ROM", Arial, sans-serif' }}
    >
      {children}
    </p>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-white/35 uppercase tracking-[0.06em] mt-4 mb-2"
      style={{ fontSize: "11px", fontWeight: 500 }}
    >
      {children}
    </p>
  );
}

function FooterLink({ href = "#", children }: { href?: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="block py-[3px] text-white/70 no-underline leading-[1.6] transition-colors duration-150 ease-in-out hover:text-white"
      style={{ fontSize: "14px", fontWeight: 450, fontFamily: '"ABC ROM", Arial, sans-serif' }}
    >
      {children}
    </a>
  );
}

export function FooterSection() {
  return (
    <footer
      className="relative overflow-hidden text-white"
      style={{ backgroundColor: "#00063d" }}
    >
      {/* Paper texture overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/paper-texture.webp"
          alt=""
          fill
          className="object-cover opacity-[0.15] mix-blend-overlay"
          aria-hidden="true"
        />
      </div>

      {/* Footer texture at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-0 pointer-events-none h-[400px]">
        <Image
          src="/images/footer-texture.png"
          alt=""
          fill
          className="object-cover object-bottom opacity-[0.3]"
          aria-hidden="true"
        />
      </div>

      {/* Main content */}
      <div
        className="relative z-10 max-w-[1440px] mx-auto pt-16 pb-10"
        style={{ paddingLeft: "clamp(20px, 3.75vw, 60px)", paddingRight: "clamp(20px, 3.75vw, 60px)" }}
      >
        {/* Top section */}
        <div className="flex flex-col lg:flex-row gap-20 mb-16 items-start">
          {/* Brand column */}
          <div className="flex flex-col gap-6 min-w-[160px]">
            {/* Logo */}
            <a
              href="#"
              className="opacity-100 hover:opacity-80 transition-opacity duration-200 ease-in-out"
              aria-label="Jasper home"
            >
              <JasperLogo className="w-[100px] text-white" />
            </a>

            {/* Social icons */}
            <div className="flex flex-row gap-4">
              {socialLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-white opacity-60 hover:opacity-100 transition-opacity duration-200 ease-in-out"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8 flex-1 w-full">
            {/* Column 1: Platform */}
            <div>
              <ColHeading>Platform</ColHeading>
              {platformLinks.map((link) => (
                <FooterLink key={link}>{link}</FooterLink>
              ))}
            </div>

            {/* Column 2: Solutions */}
            <div>
              <ColHeading>Solutions</ColHeading>
              <SubHeading>By Use Case</SubHeading>
              {solutionsByUseCase.map((link) => (
                <FooterLink key={link}>{link}</FooterLink>
              ))}
              <SubHeading>By Role</SubHeading>
              {solutionsByRole.map((link) => (
                <FooterLink key={link}>{link}</FooterLink>
              ))}
              <SubHeading>By Industry</SubHeading>
              {solutionsByIndustry.map((link) => (
                <FooterLink key={link}>{link}</FooterLink>
              ))}
            </div>

            {/* Column 3: Resources */}
            <div>
              <ColHeading>Resources</ColHeading>
              <SubHeading>Discover</SubHeading>
              {resourcesDiscover.map((link) => (
                <FooterLink key={link}>{link}</FooterLink>
              ))}
              <SubHeading>Learn</SubHeading>
              {resourcesLearn.map((link) => (
                <FooterLink key={link}>{link}</FooterLink>
              ))}
              <SubHeading>Get Support</SubHeading>
              {resourcesSupport.map((link) => (
                <FooterLink key={link}>{link}</FooterLink>
              ))}
            </div>

            {/* Column 4: Company */}
            <div>
              <ColHeading>Company</ColHeading>
              {companyLinks.map((link) => (
                <FooterLink key={link}>{link}</FooterLink>
              ))}
            </div>

            {/* Column 5: Quick Links */}
            <div>
              <ColHeading>Quick Links</ColHeading>
              {quickLinks.map((link) => (
                <FooterLink key={link}>{link}</FooterLink>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col gap-4 items-start sm:flex-row sm:items-center sm:justify-between pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p
            className="text-white/40"
            style={{ fontSize: "12px", fontWeight: 450 }}
          >
            © 2026 Jasper AI, INC.
          </p>

          <ul className="flex flex-row gap-6 list-none m-0 p-0">
            {legalLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-white/40 no-underline transition-colors duration-150 ease-in-out hover:text-white/80"
                  style={{ fontSize: "12px" }}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
