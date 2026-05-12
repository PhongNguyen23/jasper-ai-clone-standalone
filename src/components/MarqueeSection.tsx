import Image from "next/image";

const logos = [
  "wayfair",
  "boeing",
  "alliantgroup",
  "cushman",
  "cox",
  "anthropologie",
  "morningstar",
  "harpercollins",
  "prudential",
  "aaa",
  "bona",
  "cognizant",
  "hitachi",
  "iheartmedia",
  "kelly",
  "loreal",
  "mars",
  "noom",
  "sanofi",
  "supercell",
  "accenture",
  "hh",
];

const marqueeLogos = [...logos, ...logos];

export function MarqueeSection() {
  return (
    <section className="relative overflow-hidden bg-white py-14 md:py-20">
      <div className="absolute inset-0 bg-white" aria-hidden="true" />

      <div className="jasper-container relative">
        <div className="mb-8 md:mb-8">
          <p className="text-center font-heading text-[24px] leading-[26.4px] font-[450] text-[#00063d]">
            World-class marketing teams trust Jasper
          </p>
        </div>

        <div className="overflow-hidden">
          <div className="marquee-track items-center">
            {marqueeLogos.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="relative mr-[100px] flex h-20 w-40 flex-none items-center justify-start"
              >
                <Image
                  src={`/images/logos/${logo}.webp`}
                  alt=""
                  fill
                  sizes="160px"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
