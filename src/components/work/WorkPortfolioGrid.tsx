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
      description: "GIZ Germany, AgriPro Industries, Emson and other clients.",
      imageSrc: "/images/work/identity.jpg",
      href: "/work/logo",
      isReversed: false,
    },
    {
      title: "BROCHURES AND CATALOGUES",
      description: "Corporate Profile and Reports",
      imageSrc: "/images/work/brochure.jpg",
      href: "/work/brochure",
      isReversed: true,
    },
    {
      title: "WEB DESIGN, SEO & SMM",
      description: "Websites, FB Campaign, Adwords and SEO",
      imageSrc: "/images/work/web.jpg",
      href: "/work/websites",
      isReversed: false,
    },
    {
      title: "PRINT MAINSTREAM",
      description: "Corporate Profile and Reports",
      imageSrc: "/images/work/print.jpg",
      href: "/work/print",
      isReversed: true,
    },
    {
      title: "MARKETING COLLATERAL",
      description: "Food Catalogue",
      imageSrc: "/images/work/collateral.jpg",
      href: "/work/collateral",
      isReversed: false,
    },
    {
      title: "CREATIVE EXPLOITS",
      description: "Corporate Profile and Reports",
      imageSrc: "/images/work/exploit.jpg",
      href: "/work/exploits",
      isReversed: false,
    },
  ];

  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-0">
        {portfolioItems.map((item, index) => (
          <WorkPortfolioItem key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

export default WorkPortfolioGrid;

