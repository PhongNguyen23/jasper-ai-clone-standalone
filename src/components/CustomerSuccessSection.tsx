import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export function CustomerSuccessSection() {
  return (
    <>
      <style>{`
        .cs-section {
          background-color: #00063d;
          padding-top: clamp(4rem, 3.14rem + 4.29vw, 7rem);
          padding-bottom: clamp(4rem, 3.14rem + 4.29vw, 7rem);
        }

        .cs-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        @media (max-width: 768px) {
          .cs-layout {
            grid-template-columns: 1fr;
          }
        }

        .cs-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .cs-h2 {
          font-family: Feature, Georgia, serif;
          font-size: 2.375rem;
          font-weight: 450;
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: white;
        }

        .cs-body {
          font-size: 1.125rem;
          font-weight: 450;
          line-height: 1.4;
          color: rgba(255, 255, 255, 0.75);
        }

        .cs-cta-link {
          color: white;
          font-weight: 500;
          font-size: 1rem;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          border-bottom: 0.0625rem solid rgba(255, 255, 255, 0.5);
          padding-bottom: 0.125rem;
          transition: border-color 0.15s ease;
          width: fit-content;
        }

        .cs-cta-link:hover {
          border-bottom-color: white;
        }

        .cs-image-container {
          border-radius: 1rem;
          overflow: hidden;
          aspect-ratio: 4 / 3;
          position: relative;
        }
      `}</style>
      <section className="cs-section">
        <div className="jasper-container">
          <div className="cs-layout">
            <div className="cs-content">
              <h2 className="cs-h2">Built for scale, backed by experts</h2>
              <p className="cs-body">
                Jasper&apos;s Customer Success team and community of Content
                Engineers help you design smarter workflows, optimize your
                pipelines, and scale transformation across your org. You&apos;re
                not just adopting AI — you&apos;re building a better way to
                work.
              </p>
              <Link href="/customer-success" className="cs-cta-link">
                Explore Customer Success
                <ArrowRightIcon width={12} height={12} />
              </Link>
            </div>

            <div className="cs-image-container">
              <Image
                src="/images/platform-cs.avif"
                alt="Customer Success"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
