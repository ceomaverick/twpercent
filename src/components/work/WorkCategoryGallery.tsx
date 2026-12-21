"use client";

/**
 * @component WorkCategoryGallery
 * @page WorkCategory (/app/work/[category]/page.tsx)
 * @description Renders the gallery sections for a portfolio category, including text intros and image grids.
 * @shared false
 * @props sections: PortfolioSection[]
 */

import Image from "next/image";
import SharedReveal from "@/components/shared/SharedReveal";
import { PortfolioSection } from "@/data/portfolio";

interface WorkCategoryGalleryProps {
  sections: PortfolioSection[];
  useDirectSizes?: boolean;
}

const toSizedWorkPath = (src: string, size: "1140px" | "2280px") =>
  src
    .replace(/^(\/images\/work\/[^/]+)\//, `$1/${size}/`)
    .replace(/\.(jpe?g|png)$/i, ".webp");

const WorkCategoryGallery = ({ sections, useDirectSizes = true }: WorkCategoryGalleryProps) => {
  return (
    <>
      {sections.map((section, index) => (
        <section
          key={index}
          className={`w-full h-auto py-[80px] pb-[60px] overflow-x-hidden ${index % 2 !== 0 ? "bg-[#f9f9f9]" : "bg-white"}`}
        >
          <div className="container">
            <div className="flex flex-wrap -mx-[15px]">
              {/* Introduction Columns */}
              {section.introColumns.map((col, i) => {
                // Map col-sm-6 etc to Tailwind
                let colW = "md:w-1/2";
                if (col.className?.includes("col-sm-12")) colW = "w-full";
                else if (col.className?.includes("col-sm-4")) colW = "md:w-1/3";
                
                return (
                  <div key={i} className={`relative w-full px-[15px] ${colW} ${col.type === "image" ? "order-[-2] md:order-none" : "order-[-1] md:order-none"}`}>
                    <SharedReveal direction="up" delay={i * 0.1} duration={0.45}>
                      {col.type === "image" && col.image && (
                        useDirectSizes ? (
                          <img
                            src={toSizedWorkPath(col.image, "1140px")}
                            srcSet={`${toSizedWorkPath(col.image, "1140px")} 1x, ${toSizedWorkPath(col.image, "2280px")} 2x`}
                            alt="Portfolio Image"
                            loading="eager"
                            decoding="async"
                            className={`block w-full max-w-full h-auto min-h-[200px] bg-neutral-100 animate-pulse ${col.className?.includes("border") ? "border border-neutral-100" : ""}`}
                            ref={(el) => {
                              if (el?.complete) el.classList.remove("bg-neutral-100", "min-h-[200px]", "animate-pulse");
                            }}
                            onLoad={(e) => e.currentTarget.classList.remove("bg-neutral-100", "min-h-[200px]", "animate-pulse")}
                          />
                        ) : (
                          <Image
                            src={col.image}
                            alt="Portfolio Image"
                            width={800}
                            height={600}
                            quality={90}
                            className="block max-w-full h-auto bg-neutral-100"
                            onLoad={(e) => e.currentTarget.classList.remove("bg-neutral-100")}
                            style={{ height: 'auto' }}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                          />
                        )
                      )}
                      {col.type === "text" && col.content && (
                        <div className={`${col.className?.includes("text-center") ? "text-center" : "text-left"} mt-8 md:mt-0`}>
                          {col.content.client && (
                            <>
                              <h5 className="inline-flex items-center gap-2 font-[500] text-[15px] pb-[10px] m-0 leading-[14px] uppercase text-[#111]">
                                <svg className="w-4 h-4 text-[#999] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                  <circle cx="12" cy="7" r="4" />
                                </svg>
                                CLIENT
                              </h5>
                              <p className="mb-6 font-[300] text-[16px] text-[#444]">{col.content.client}</p>
                            </>
                          )}
                          {col.content.project && (
                            <>
                              <h5 className="inline-flex items-center gap-2 font-[500] text-[15px] pb-[10px] m-0 leading-[14px] uppercase text-[#111]">
                                <svg className="w-4 h-4 text-[#999] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
                                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                                </svg>
                                PROJECT
                              </h5>
                              <p className="mb-6 font-[300] text-[16px] text-[#444]">{col.content.project}</p>
                            </>
                          )}
                          {col.content.details && (
                            <>
                              <h5 className="inline-flex items-center gap-2 font-[500] text-[15px] pb-[10px] m-0 leading-[14px] uppercase text-[#111]">
                                <svg className="w-4 h-4 text-[#999] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                                  <polyline points="14 2 14 8 20 8" />
                                  <line x1="16" x2="8" y1="13" y2="13" />
                                  <line x1="16" x2="8" y1="17" y2="17" />
                                </svg>
                                {col.content.detailsTitle || "DETAILS"}
                              </h5>
                              <p className="font-[300] text-[16px] text-[#444]">{col.content.details}</p>
                            </>
                          )}
                        </div>
                      )}
                    </SharedReveal>
                  </div>
                );
              })}

              {/* Clearfix simulation */}
              {!section.isOdd && section.introColumns.every(c => c.type === "text") && (
                <div className="w-full"></div>
              )}

              {/* Gallery */}
              {section.gallery.map((img, i) => {
                const isSingleImage = section.gallery.length === 1;
                const hasIntroImage = section.introColumns.some((c) => c.type === "image");
                const isMobileLeadImage = !hasIntroImage && i === 0;
                
                let colW = "md:w-1/2";
                if (img.className?.includes("col-md-6")) {
                  colW = "w-full md:w-1/2";
                } else if (isSingleImage || img.className?.includes("col-sm-12")) {
                  colW = "w-full";
                } else if (img.className?.includes("col-sm-4")) {
                  colW = "md:w-1/3";
                } else if (img.className?.includes("col-sm-3")) {
                  colW = "md:w-1/4";
                }
                
                const desktopMt = img.className?.includes("s-t30") ? "md:mt-[30px]" : "md:mt-[50px]";
                const mt = isMobileLeadImage
                  ? `mt-0 ${desktopMt}`
                  : img.className?.includes("s-t30")
                    ? "mt-[30px]"
                    : "mt-[50px]";
                const orderClass = isMobileLeadImage ? "order-[-2] md:order-none" : "";
                
                return (
                  <div
                    key={i}
                    className={`relative px-[15px] ${colW} ${mt} ${orderClass}`}
                  >
                    <SharedReveal direction="up" delay={0.15 + (i % 4) * 0.05}>
                      {useDirectSizes ? (
                        <img
                          src={toSizedWorkPath(img.src, "1140px")}
                          srcSet={`${toSizedWorkPath(img.src, "1140px")} 1x, ${toSizedWorkPath(img.src, "2280px")} 2x`}
                          alt="Portfolio Gallery Image"
                          loading="eager"
                          decoding="async"
                          className={`block w-full max-w-full h-auto min-h-[200px] bg-neutral-100 animate-pulse ${img.className?.includes("border") ? "border border-neutral-100" : ""}`}
                          ref={(el) => {
                            if (el?.complete) el.classList.remove("bg-neutral-100", "min-h-[200px]", "animate-pulse");
                          }}
                          onLoad={(e) => e.currentTarget.classList.remove("bg-neutral-100", "min-h-[200px]", "animate-pulse")}
                        />
                      ) : (
                        <Image
                          src={img.src}
                          alt="Portfolio Gallery Image"
                          width={1200}
                          height={800}
                          quality={90}
                          className="block max-w-full h-auto bg-neutral-100"
                            onLoad={(e) => e.currentTarget.classList.remove("bg-neutral-100")}
                          style={{ height: 'auto' }}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                        />
                      )}
                    </SharedReveal>
                  </div>
                );
              })}

              {/* Icons Section */}
              {section.icons && (
                <div className="w-full px-[15px] mt-[50px]">
                  <div className="flex flex-wrap -mx-[15px]">
                    {section.icons.map((icon, i) => (
                      <div key={i} className="w-full md:w-1/3 px-[15px] text-center mb-10">
                        <SharedReveal direction="up" delay={0.2 + i * 0.1}>
                          <Image
                            src={icon.src}
                            alt={icon.label}
                            width={100}
                            height={100}
                            className="block max-w-full h-auto mx-auto mb-4"
                            style={{ height: 'auto' }}
                            loading="lazy"
                            decoding="async"
                            sizes="100px"
                          />
                          <p className="uppercase tracking-wider">{icon.label}</p>
                        </SharedReveal>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default WorkCategoryGallery;

