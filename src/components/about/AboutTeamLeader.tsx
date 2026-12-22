/**
 * @component AboutTeamLeader
 * @page About (/app/about/page.tsx)
 * @description Profile section for the agency's creative lead.
 * @shared false
 * @props none
 */
"use client";

import Image from "next/image";
import { useInView } from "@/hooks/useInView";
import SharedReveal from "@/components/shared/SharedReveal";

const AboutTeamLeader = () => {
  const skills = [
    { name: "NARRATIVE ARCHITECTURE", value: 90, color: "bg-[#3b3b3b]" },
    { name: "VISUAL LOGIC", value: 85, color: "bg-[#222]" },
    { name: "DIGITAL INFRASTRUCTURE", value: 75, color: "bg-[#414141]" },
    { name: "MARKET LEVERAGE", value: 95, color: "bg-[#222]" },
  ];

  const { ref, isInView } = useInView({ once: false });
  return (
    <section id="team-leader" className="py-[100px] bg-white overflow-hidden scroll-mt-[56px] md:scroll-mt-[77px]">
      <div className="container">
        <SharedReveal direction="up" delay={0.2} className="flex flex-wrap -mx-[15px] items-center">
          <div className="w-full md:w-5/12 px-[15px] mb-[60px] md:mb-0">
            <div className="relative min-h-[420px] md:mr-[25px] shadow-sm bg-[#f7f7f7]">
              <Image quality={95}
                src="/images/team/avi.jpg"
                alt="Avinash Deshmukh"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover object-top"
                priority
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
          <div className="w-full md:w-7/12 px-[15px]">
            <div className="md:ml-[25px]">
              <h2 className="text-black text-xl md:text-2xl font-[500] pb-[20px] leading-[1.3] text-[#111] uppercase tracking-wide">
                Avinash Deshmukh | <span className="text-[#999] font-[300] normal-case text-[0.75em]">Creative Lead & Tech Nerd</span>
              </h2>
              <p className="pb-[20px] text-[17px] leading-[1.7] text-[#444]">
                With over a decade in high-stakes advertising, Avinash
                specializes in uncovering the strategic narratives that standard
                campaigns miss. He doesn&apos;t just design—he builds visual
                systems grounded in technical precision and market authority.
              </p>

              <div ref={ref} className="space-y-[10px] mt-[30px]">
                {skills.map((skill, index) => (
                  <div key={index} className="h-[35px] bg-[#eee] w-full relative">
                    <div
                      className={`h-full ${skill.color} absolute left-0 top-0 flex items-center`}
                      style={{
                        width: isInView ? `${skill.value}%` : "0%",
                        transition: `width 1.5s ease-out ${0.5 + index * 0.1}s`,
                      }}
                      aria-valuenow={skill.value}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <span className="w-full px-[20px] text-white text-[12px] tracking-[2px] uppercase whitespace-nowrap flex justify-between items-center">
                        <span className="font-medium">{skill.name}</span>
                        <i className="not-italic font-medium opacity-80">{skill.value}%</i>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SharedReveal>
      </div>
    </section>
  );
};

export default AboutTeamLeader;


