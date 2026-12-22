/**
 * @component ServicesDigitalDesign
 * @page Services (/app/services/page.tsx)
 * @description Section detailing digital design and marketing services.
 * @shared false
 * @props none
 */

import Image from "next/image";
import SharedReveal from "@/components/shared/SharedReveal";

const ServicesDigitalDesign = () => {
  return (
    <section id="digital-design" className="bg-white py-[60px] md:py-[100px] scroll-mt-[56px] md:scroll-mt-[77px]">
      <div className="container">
        <div className="flex flex-wrap -mx-[15px] items-center">
          <div className="w-full md:w-4/12 px-[15px] mb-[60px] md:mb-0">
            <SharedReveal direction="up" delay={0.2}>
              <h2 className="text-black text-[24px] font-[500] mb-[20px] leading-[1.3] uppercase tracking-wide">DIGITAL DESIGN AND MARKETING</h2>
              <div className="mb-[20px]">
                <svg width="40" height="4">
                  <rect width="40" height="4" style={{ fill: "#5d5d5d" }} />
                </svg>
              </div>
              <p className="text-[17px] leading-[1.7] text-[#444]">
                A great interface isn&apos;t just intuitive—it converts. We design
                digital experiences that turn casual visitors into loyal
                customers on any screen.
              </p>
            </SharedReveal>
          </div>
          <div className="w-full md:w-8/12 px-[15px] text-center">
            <SharedReveal direction="down" delay={0.3}>
              <Image quality={95}
                src="/images/services/services-digital-design-showcase-new-final.webp"
                alt="Digital Marketing Hero"
                width={800}
                height={600}
                className="mx-auto h-auto max-w-full"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </SharedReveal>
          </div>
        </div>
        
        <div className="flex flex-wrap -mx-[15px] mt-[40px] md:mt-[60px]">
          {[
            { title: "SOCIAL MEDIA MARKETING", desc: "Likes don't pay the bills. We pinpoint the 20% of content formats that drive 80% of your real engagement, reach, and brand loyalty." },
            { title: "WEBSITE DESIGN", desc: "Your website should be your best salesperson. We design fast, friction-free journeys built around the actions that actually convert." },
            { title: "SEARCH ENGINE OPTIMIZATION", desc: "Rankings mean nothing without revenue. We target the 20% of high-intent search terms that capture 80% of your market's buying demand." },
            { title: "PERFORMANCE ADVERTISING", desc: "Stop burning budget on broad reach. We run focused Google and Meta campaigns aimed strictly at the 20% of prospects most likely to buy." }
          ].map((card, i) => (
            <div key={i} className={`w-full md:w-5/12 px-[15px] mb-[40px] ${i % 2 !== 0 ? "md:ml-[16.666%]" : ""}`}>
              <SharedReveal direction={i < 2 ? "down" : "up"} delay={0.4 + i * 0.1}>
                <h4 className="text-[18px] font-[500] mb-[15px] uppercase text-[#222]">{card.title}</h4>
                <p>
                  {card.desc}
                </p>
              </SharedReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesDigitalDesign;

