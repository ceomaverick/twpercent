/**
 * @component WorkPortfolioGrid
 * @page Work (/app/work/page.tsx)
 * @description Renders a vertical list of portfolio categories with images and descriptions.
 * @shared false
 * @props none
 */

import WorkPortfolioItem from "@/components/work/WorkPortfolioItem";

const WorkPortfolioGrid = () => {
  const portfolioItems = [
    {
      title: "CORPORATE IDENTITY",
      description: "Brand systems for GIZ, AgriPro & more.",
      imageSrc: "/images/work/identity.jpg",
      href: "/work/logo",
      isReversed: false,
    },
    {
      title: "BROCHURES AND CATALOGS",
      description: "Print & digital profiles that convert.",
      imageSrc: "/images/work/brochure.jpg",
      href: "/work/brochure",
      isReversed: true,
    },
    {
      title: "WEB DESIGN, SEO & SMM",
      description: "Websites, search, and social growth.",
      imageSrc: "/images/work/web.jpg",
      href: "/work/websites",
      isReversed: false,
    },
    {
      title: "UI / UX DESIGN",
      description: "Mobile interfaces, app iconography, and user flows.",
      imageSrc: "/images/work/uiux.jpg",
      href: "/work/uiux",
      isReversed: true,
    },
    {
      title: "PRINT MAINSTREAM",
      description: "Editorial, packaging, and campaign print.",
      imageSrc: "/images/work/print.jpg",
      href: "/work/print",
      isReversed: false,
    },
    {
      title: "MARKETING COLLATERAL",
      description: "Sales decks and brand touchpoints.",
      imageSrc: "/images/work/collateral.jpg",
      href: "/work/collateral",
      isReversed: true,
    },
    {
      title: "CREATIVE EXPLOITS",
      description: "Bold concepts and visual storytelling.",
      imageSrc: "/images/work/exploit.jpg",
      href: "/work/exploits",
      isReversed: false,
    },
  ];

  return (
    <section id="portfolio-grid" className="py-20 overflow-hidden scroll-mt-[56px] md:scroll-mt-[77px]">
      <div className="container mx-auto px-4 md:px-0">
        {portfolioItems.map((item, index) => (
          <WorkPortfolioItem key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

export default WorkPortfolioGrid;

