"use client";

import Link from "next/link";
import Image from "next/image";
import SharedReveal from "@/components/shared/SharedReveal";

const featuredWork = [
  {
    title: "Brand Identity & Logo",
    category: "Corporate Identity",
    src: "/images/work/identity/1140px/vibrant-master.webp",
    href: "/work/logo",
  },
  {
    title: "Responsive Web Design",
    category: "Digital & Web",
    src: "/images/work/web/1140px/inaaya-gift-main.webp",
    href: "/work/websites",
  },
  {
    title: "Mobile App UI / UX",
    category: "UI / UX Design",
    src: "/images/work/uiux/1140px/hotelinsight-04.webp",
    href: "/work/uiux",
  },
];

export default function HomeWorkStrip() {
  return (
    <section className="bg-white py-[80px] md:py-[100px] overflow-hidden">
      <div className="container">
        <SharedReveal direction="up" delay={0.1}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-[40px] gap-4">
            <div>
              <h2 className="text-black text-[24px] font-[500] uppercase leading-[1.3]">
                Selected Work
              </h2>
              <p className="text-[#444] mt-2">
                Proof of craft across branding, web, and product design.
              </p>
            </div>
            <Link
              href="/work"
              className="text-[12px] font-[500] uppercase tracking-[2px] text-black hover:opacity-60 transition-opacity"
            >
              View All Work →
            </Link>
          </div>
        </SharedReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
          {featuredWork.map((item, index) => (
            <SharedReveal key={item.href} direction="up" delay={0.15 + index * 0.1}>
              <Link href={item.href} className="group block">
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#f7f7f7] border border-[#eee]">
                  <Image
                    quality={95}
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <span className="block text-[11px] uppercase tracking-[2px] text-[#777]">
                    {item.category}
                  </span>
                  <h3 className="text-[15px] font-[500] text-black mt-1 group-hover:opacity-70 transition-opacity">
                    {item.title}
                  </h3>
                </div>
              </Link>
            </SharedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
