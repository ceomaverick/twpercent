import SharedFloatingNav from "@/components/shared/SharedFloatingNav";
import { portfolioData } from "@/data/portfolio";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import WorkCategoryHero from "@/components/work/WorkCategoryHero";
import WorkCategoryGallery from "@/components/work/WorkCategoryGallery";
import WorkCategoryBackButton from "@/components/work/WorkCategoryBackButton";

const heroBackgrounds: Record<string, string> = {
  "brochure-bg": "/images/backgrounds/spread.jpg",
  "collateral-bg": "/images/backgrounds/rice.jpg",
  "exploits-bg": "/images/backgrounds/exp-bg.jpg",
  "logo-bg": "/images/backgrounds/rice.jpg",
  "print-bg": "/images/backgrounds/reading.jpg",
  "web-bg": "/images/backgrounds/laptop.jpg",
  "exploit-bg": "/images/backgrounds/exp-bg.jpg",
  "social-bg": "/images/backgrounds/shared-contact-bg.webp",
  "uiux-bg": "/images/work/uiux/freesize/uiux-bg.webp",
};

export async function generateStaticParams() {
  return Object.keys(portfolioData).map((category) => ({
    category,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const data = portfolioData[category];

  if (!data) return {};

  return {
    title: `${data.title} Portfolio`,
    description: `Check out our ${data.title.toLowerCase()} portfolio. We have worked with some of the best brands in Mumbai and India.`,
    alternates: {
      canonical: `/work/${category}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const data = portfolioData[category];

  if (!data) {
    notFound();
  }

  const heroBg = heroBackgrounds[data.heroClass] || "";

  return (
    <main className="overflow-x-clip">
      <WorkCategoryHero title={data.title} heroBg={heroBg} />
      <SharedFloatingNav />
      <WorkCategoryGallery sections={data.sections} />
      <WorkCategoryBackButton />
    </main>
  );
}
