/**
 * @component AboutTeamList
 * @page About (/app/about/page.tsx)
 * @description Renders a list of core team members with their roles, bios, and skills.
 * @shared false
 * @props none
 */

import AboutTeamMember from "@/components/about/AboutTeamMember";

const AboutTeamList = () => {
  return (
    <section className="bg-[#f7f7f7] py-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-0">
        <AboutTeamMember
          name="Priyanka Jadhav"
          role="Art Director"
          bio="Priyanka turns brand strategy into visuals people actually feel. She bridges art and commercial intent, crafting design systems that connect with your audience at first glance."
          imageClass="member-one"
          isReversed={true}
          skills={[
            {
              name: "ART DIRECTION",
              value: 90,
              color: "blue",
              magic1: "magic-1",
              magic2: "magic-2",
            },
            {
              name: "BRAND LOGIC",
              value: 75,
              color: "yellow",
              magic1: "magic-11",
              magic2: "magic-22",
            },
            {
              name: "USER JOURNEY",
              value: 75,
              color: "pink",
              magic1: "magic-11",
              magic2: "magic-22",
            },
            {
              name: "VISUAL SYSTEMS",
              value: 90,
              color: "green",
              magic1: "magic-1",
              magic2: "magic-2",
            },
          ]}
        />

        <AboutTeamMember
          name="Snehal Thorat"
          role="Web Developer"
          bio="Snehal treats code as part of the design. He builds fast, reliable digital platforms where clean backend architecture meets crisp, friction-free interfaces."
          imageClass="member-two"
          isReversed={false}
          skills={[
            {
              name: "DIGITAL ARCHITECTURE",
              value: 95,
              color: "blue",
              magic1: "magic-1",
              magic2: "magic-2",
            },
            {
              name: "RETINA UI",
              value: 90,
              color: "yellow",
              magic1: "magic-11",
              magic2: "magic-22",
            },
            {
              name: "CODE EFFICIENCY",
              value: 75,
              color: "pink",
              magic1: "magic-111",
              magic2: "magic-222",
            },
            {
              name: "SYSTEM LOGIC",
              value: 90,
              color: "green",
              magic1: "magic-1111",
              magic2: "magic-2222",
            },
          ]}
        />

        <AboutTeamMember
          name="Raghu Thomas"
          role="Fashion Photographer"
          bio="Raghu brings the 'European Fresh' eye that sets TwentyPercent apart. He turns commercial shoots into editorial-grade visuals that elevate how your brand is perceived."
          imageClass="member-four"
          isReversed={true}
          skills={[
            {
              name: "EUROPEAN FRESH",
              value: 90,
              color: "blue",
              magic1: "magic-1",
              magic2: "magic-2",
            },
            {
              name: "ATMOSPHERIC",
              value: 85,
              color: "yellow",
              magic1: "magic-11",
              magic2: "magic-22",
            },
            {
              name: "MINIMALIST FRAME",
              value: 75,
              color: "pink",
              magic1: "magic-111",
              magic2: "magic-222",
            },
            {
              name: "EDITORIAL",
              value: 80,
              color: "green",
              magic1: "magic-1111",
              magic2: "magic-2222",
            },
          ]}
        />
      </div>
    </section>
  );
};

export default AboutTeamList;

