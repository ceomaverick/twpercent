/**
 * @component ServicesGraphicDesign
 * @page Services (/app/services/page.tsx)
 * @description Section detailing graphic design and marketing support services.
 * @shared false
 * @props none
 */

import Image from "next/image";
import SharedReveal from "@/components/shared/SharedReveal";

const ServicesGraphicDesign = () => {
  return (
    <section className="bg-[#eee] pt-[60px] pb-[60px] md:pt-0 md:pb-[100px]">
      <div className="container">
        <div className="flex flex-wrap -mx-[15px] items-center">
          {/* IMPORTANT (Scoped to ServicesGraphicDesign only): The top-left image (/images/services/page.png) is cut to sit flush against the top edge of this section. Do NOT add top padding to the section or top margin to this image column on desktop. This is a special, limited rule for this section only — do not apply to other sections unless explicitly specified. */}
          <div className="w-full md:w-7/12 px-[15px] text-center order-last md:order-none md:self-start mt-[40px] md:mt-0">
            <SharedReveal direction="down" delay={0.2}>
              <Image quality={95}
                src="/images/services/services-graphic-design-showcase.webp"
                alt="Graphic Design Hero"
                width={800}
                height={600}
                className="mx-auto h-auto max-w-full"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </SharedReveal>
          </div>
          <div className="w-full md:w-5/12 px-[15px] order-first md:order-none md:pt-[100px]">
            <SharedReveal direction="up" delay={0.3}>
              <h2 className="text-black text-[24px] font-[500] mb-[20px] leading-[1.3] uppercase tracking-wide">GRAPHIC DESIGN AND MARKETING SUPPORT</h2>
              <div className="mb-[20px]">
                <svg width="40" height="4">
                  <rect width="40" height="4" style={{ fill: "#5d5d5d" }} />
                </svg>
              </div>
              <p className="text-[17px] leading-[1.7] text-[#444] mb-[20px]">
                Clutter kills attention. We strip away visual noise to deliver
                one clear brand message that lands instantly across every
                physical and digital touchpoint.
              </p>
            </SharedReveal>
          </div>
          
          <div className="w-full md:w-5/12 px-[15px] mb-[40px]">
            <SharedReveal direction="down" delay={0.4}>
              <h4 className="text-[18px] font-medium mb-[15px] uppercase text-[#222]">CREATIVE DESIGN</h4>
              <p>
                Good design isn&apos;t decoration—it&apos;s authority. Whether you&apos;re launching
                from scratch or refreshing an established brand, we build visual
                systems that command trust at first glance.
              </p>
            </SharedReveal>
          </div>
          <div className="w-full md:w-5/12 md:ml-[16.666%] px-[15px] mb-[40px]">
            <SharedReveal direction="down" delay={0.5}>
              <h4 className="text-[18px] font-medium mb-[15px] uppercase text-[#222]">MARKETING COLLATERAL</h4>
              <p>
                Every printed piece should pull its weight. From stationery to
                signage, we design collateral that captures attention and
                reinforces your positioning.
              </p>
            </SharedReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesGraphicDesign;

