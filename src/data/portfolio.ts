export interface PortfolioImage {
  src: string;
  className?: string; // e.g., "col-sm-12", "col-sm-6", "col-md-12", "col-md-6"
}

export interface PortfolioIcon {
  src: string;
  label: string;
}

export interface IntroColumn {
  type: "text" | "image";
  content?: {
    client?: string;
    project?: string;
    details?: string;
    detailsTitle?: string;
  };
  image?: string;
  className?: string; // defaults to col-md-6 or col-sm-6
}

export interface PortfolioSection {
  introColumns: IntroColumn[];
  gallery: PortfolioImage[];
  isOdd?: boolean;
  icons?: PortfolioIcon[]; // for Mixed Bag
}

export interface PortfolioCategory {
  title: string;
  heroClass: string;
  sections: PortfolioSection[];
}

export const portfolioData: Record<string, PortfolioCategory> = {
  logo: {
    title: "IDENTITY",
    heroClass: "logo-bg",
    sections: [
      {
        introColumns: [
          { type: "image", image: "/images/work/identity/philogo.jpg" },
          {
            type: "text",
            content: {
              client: "Pacific Habitats India Pvt Ltd",
              project: "Corporate Identity Design",
              details:
                "We engineered a monogrammatic anchor for a brand emerging from zero. The PHI identity is a masterclass in market-entry precision—turning a new idea into an immediate industry legacy.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/identity/phista.jpg", className: "col-sm-12" },
          { src: "/images/work/identity/philfolder.jpg", className: "col-sm-6" },
          { src: "/images/work/identity/philopen.jpg", className: "col-sm-6" },
          { src: "/images/work/identity/phicard.jpg", className: "col-sm-12" },
          { src: "/images/work/identity/phishirt.jpg", className: "col-sm-6" },
          { src: "/images/work/identity/phicost.jpg", className: "col-sm-6" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            content: {
              client: "Vibrant Holiday Destinations",
              project: "Corporate Identity Design",
              details:
                "We captured the high-velocity energy of motion. The identity uses a strategic 'Swoosh-V' geometry to communicate freedom and reliability—the essential levers for building immediate trust in the travel sector.",
            },
          },
          { type: "image", image: "/images/work/identity/vibrant-master.jpg" },
        ],
        gallery: [
          { src: "/images/work/identity/vibrant-stationery.jpg", className: "col-sm-12" },
          { src: "/images/work/identity/vibrant-bag.jpg", className: "col-sm-6" },
          { src: "/images/work/identity/vibrant-door.jpg", className: "col-sm-6" },
          { src: "/images/work/identity/vibrant-mockup.jpg", className: "col-sm-12" },
        ],
      },
      {
        introColumns: [
          { type: "image", image: "/images/work/identity/fn-one.jpg" },
          {
            type: "text",
            content: {
              client: "Future Networks",
              project: "Project Identity Design",
              details:
                "Identity as an Interface. For Future Networks, we synthesized circuit-board precision with a modern device silhouette. This isn't just a logo; it's a visual manifestation of the client's core technological backbone.",
            },
          },
        ],
        gallery: [{ src: "/images/work/identity/fn-two.jpg", className: "col-sm-12" }],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            content: {
              client: "IQ Residences",
              project: "Corporate Identity Design",
              details:
                "Architecting Market Dominance. We transformed 'IQ' from a name into a regional powerhouse, engineering a comprehensive visual system that dominated physical, digital, and outdoor landscapes.",
            },
          },
          { type: "image", image: "/images/work/identity/iq-wall.jpg" },
        ],
        gallery: [
          { src: "/images/work/identity/iq-web.jpg", className: "col-sm-12" },
          { src: "/images/work/identity/iq-phone.jpg", className: "col-sm-6" },
          { src: "/images/work/identity/iq-usb.jpg", className: "col-sm-6" },
          { src: "/images/work/identity/iq-card-v2.webp", className: "col-sm-6" },
          { src: "/images/work/identity/iq-cup.webp", className: "col-sm-6" },
          { src: "/images/work/identity/iq-bag.webp", className: "col-sm-6" },
          { src: "/images/work/identity/iq-umbrella.webp", className: "col-sm-6" },
          { src: "/images/work/identity/iq-billboard.webp", className: "col-sm-12" },
        ],
      },
      {
        introColumns: [
          { type: "image", image: "/images/work/identity/suruchi-milk.webp" },
          {
            type: "text",
            content: {
              client: "Suruchi Dairy",
              project: "Brand Identity & Packaging System",
              details:
                "Tradition Engineered for Scale. From a single village dairy in 1997 to a household name processing 350,000 litres daily across Pune, Mumbai, and Ahmednagar—we crafted a cohesive visual identity spanning milk pouches, ghee, tetra packs, retail kiosks, and fleet branding.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/identity/Suruchi-bottle.webp", className: "col-sm-6" },
          { src: "/images/work/identity/Suruchi-ghee.webp", className: "col-sm-6" },
          { src: "/images/work/identity/Suruchi-identity.webp", className: "col-sm-12" },
          { src: "/images/work/identity/Suruchi-tetra.webp", className: "col-sm-6" },
          { src: "/images/work/identity/Suruchi-coller.webp", className: "col-sm-6" },
          { src: "/images/work/identity/Suruchi-kiosk.webp", className: "col-sm-6" },
          { src: "/images/work/identity/Suruchi-person.webp", className: "col-sm-6" },
          { src: "/images/work/identity/Suruchi-van.webp", className: "col-sm-12" },
        ],
      },
      {
        introColumns: [
          {
            type: "image",
            image: "/images/work/identity/01-kaushubha-logo-on-th-wall.webp",
          },
          {
            type: "text",
            content: {
              client: "Kaushubha Minerals",
              project: "Corporate Identity Design",
              details:
                "For a company rooted in mineral quarrying, we crafted a down-to-earth identity that feels close to the ground it works. Drawing inspiration from the natural strata and layers of the earth, the visual system is cohesive, grounded, and built to carry the brand seamlessly from quarry sites to corporate spaces.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/identity/14-kaushubha-earth-moving.webp", className: "col-sm-12" },
          { src: "/images/work/identity/02-kaushubha-business-card.webp", className: "col-sm-6" },
          { src: "/images/work/identity/03-kaushubha-office-stationary.webp", className: "col-sm-6" },
          { src: "/images/work/identity/04-kaushubha-identity-cards.webp", className: "col-sm-6" },
          { src: "/images/work/identity/05-kaushubha-coffee-mugs.webp", className: "col-sm-6" },
          { src: "/images/work/identity/06-kaushubha-circket-trophy.webp", className: "col-sm-12" },
          { src: "/images/work/identity/07-kaushubha-miner-clothes.webp", className: "col-sm-6" },
          { src: "/images/work/identity/08-kaushubha-corporate-dress.webp", className: "col-sm-6" },
          { src: "/images/work/identity/09-kaushubha-ceo.webp", className: "col-sm-6" },
          { src: "/images/work/identity/10-kaushubha-reception.webp", className: "col-sm-6" },
          { src: "/images/work/identity/11-kaushubha-metro-station.webp", className: "col-sm-12" },
          { src: "/images/work/identity/12-kaushubha-monument.webp", className: "col-sm-6" },
          { src: "/images/work/identity/13-kaushubha-site-office.webp", className: "col-sm-6" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          { type: "image", image: "/images/work/identity/bloom.jpg" },
          {
            type: "text",
            content: {
              client: "Bloom",
              project: "Brand Identity & Logo Design",
              details:
                "Crafted for the spa brand Bloom, the logo brings together delicate petals to form a serene, organic mark that embodies relaxation, renewal, and natural elegance.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/identity/bloom-large.jpg", className: "col-sm-12" },
        ],
      },
      {
        introColumns: [
          { type: "image", image: "/images/work/identity/stratum.webp" },
          {
            type: "text",
            content: {
              client: "Stratum",
              project: "Brand Identity & Logo Design",
              details:
                "Crafted for Stratum, an orthopedic support brand offering knee caps, cervical collars, wrist bands, and back bands, the identity pairs a clean, interlocking structural mark with modern typography built for clarity and trust.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/identity/stratum-large-v2.webp", className: "col-sm-12" },
          { src: "/images/work/identity/stratum-packaging.webp", className: "col-sm-6" },
          { src: "/images/work/identity/stratum-wristband.webp", className: "col-sm-6" },
          { src: "/images/work/identity/stratum-backband.webp", className: "col-sm-6" },
          { src: "/images/work/identity/stratum-sleeve.webp", className: "col-sm-6" },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-12 text-center",
            content: {
              detailsTitle: "Other client work",
              details:
                "Efficiency in Craft. Even with modular requirements, we refuse to settle for the generic. Our goal is the surgical creation of unique, meaningful marks that exert maximum brand influence from the first point of engagement.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/identity/rashid.jpg", className: "col-sm-6" },
          { src: "/images/work/identity/gold.jpg", className: "col-sm-6" },
          { src: "/images/work/identity/scale.jpg", className: "col-sm-6" },
        ],
      },
    ],
  },
  brochure: {
    title: "BROCHURES",
    heroClass: "brochure-bg",
    sections: [
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ)",
              project: "Report Design and Development",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "GIZ demanded international excellence for rural development in India. We engineered a high-velocity layout that synchronized German precision with local resonance. The result was a fresh, clean, and authoritative report that strictly adhered to global brand guidelines while capturing national interest.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/brochures/gz1.jpg", className: "col-sm-12" },
          { src: "/images/work/brochures/gz2.jpg", className: "col-sm-12" },
          { src: "/images/work/brochures/gz3.jpg", className: "col-sm-6" },
          { src: "/images/work/brochures/gz4.jpg", className: "col-sm-6" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "AgriPro Asia, Mumbai and Muscat.",
              project: "Food Catalog and Leaflets",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "AgriPro is a community-led food chain disruptor. We moved beyond typical EXIM catalogs to engineer a visually inspiring coffee table book. This high-octane literature delivers deep technical information through a premium aesthetic, proving that industrial food chain experts can dominate through world-class design.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/brochures/agripro-brochure-01.jpg", className: "col-md-12" },
          { src: "/images/work/brochures/agripro-brochure-02.jpg", className: "col-md-12" },
          { src: "/images/work/brochures/agripro-brochure-03.jpg", className: "col-md-12" },
          { src: "/images/work/brochures/agripro-brochure-04.jpg", className: "col-md-12" },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Godrej Properties, Mumbai.",
              project: "Project Brochures for Godrej E-City, Godrej Horizon",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Godrej Properties requires high-velocity creativity on a massive scale. We engineered three distinct project brochures across India, including this Bengaluru feature. Each layout captures the elite status of the property, delivering sophisticated market positioning under tight deadlines to match Godrej's demanding corporate standards.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/brochures/godrej-brochure-01.jpg", className: "col-sm-12" },
          { src: "/images/work/brochures/godrej-brochure-03.jpg", className: "col-sm-6" },
          { src: "/images/work/brochures/godrej-brochure-04.jpg", className: "col-sm-6" },
          { src: "/images/work/brochures/godrej-brochure-05.jpg", className: "col-sm-6" },
          { src: "/images/work/brochures/godrej-brochure-06.jpg", className: "col-sm-6" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "KEMPS SHOPPE, Mumbai.",
              project: "Brochure design and content development.",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "This boutique project at Kemps Corner required immediate sophistication. We isolated the 'glass facade' as a strategic design lever, capturing playful reflections to engineer a high-end visual experience. The brochure exceeded expectations, transforming a simple brief into a potent tool for high-net-worth engagement.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/brochures/kemps-shoppe-01.jpg", className: "col-sm-6" },
          { src: "/images/work/brochures/kemps-shoppe-02.jpg", className: "col-sm-6" },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ)",
              project: "Report Design and Development",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "GIZ demanded international excellence for rural development in India. We engineered a high-velocity layout that synchronized German precision with local resonance. The result was a fresh, clean, and authoritative report that strictly adhered to global brand guidelines while capturing national interest.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/brochures/m1.jpg", className: "col-sm-12" },
          { src: "/images/work/brochures/m2.jpg", className: "col-sm-6" },
          { src: "/images/work/brochures/m3.jpg", className: "col-sm-6" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "BlueWater Ventures, Lucknow.",
              project: "Brochure design and content development.",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "For BlueWater Ventures, we engineered an authoritative brochure built for the Lucknow market. By isolating key architectural reflections, we created a sophisticated layout that dominates the physical marketing landscape. The result is a high-velocity collateral piece that delivers clarity and builds immediate developer trust.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/brochures/olm-3.jpg", className: "col-sm-12" },
          { src: "/images/work/brochures/olm-4.jpg", className: "col-sm-12" },
          { src: "/images/work/brochures/olm-5.jpg", className: "col-sm-12" },
          { src: "/images/work/brochures/olm-6.jpg", className: "col-sm-12" },
        ],
      },
    ],
  },
  websites: {
    title: "WEBDESIGN",
    heroClass: "web-bg",
    sections: [
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Vedsmriti Foundation",
              project: "Web Design, Editorial Architecture & Multilingual UX",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Ancient Wisdom, Reimagined for Fast-Paced Minds. For Vedsmriti Foundation, we set out to make the Vedas approachable for modern readers who don’t have hours to spare—without losing the sacred, magical aura of the original texts. Available in English and Marathi, the experience pairs quick summaries and captivating stories with interactive Veda discovery and soothing ambient music, turning what often feels like a dense study book into an immersive, unforgettable journey.",
            },
          },
        ],
        gallery: [{ src: "/images/work/web/vedas-unbound-02.jpg", className: "col-sm-12" }],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Funding Turkey",
              project: "Web Design & Digital Strategy",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Own a Piece of History and the Future. For Funding Turkey, we designed a web experience that blends patriotic Turkish pride with a modern tourism sensibility to attract global investors to the Citizenship by Investment (CBI) program. Pairing bold crimson accents and sweeping views of Istanbul and Cappadocia with clear investment pathways, the site turns complex real estate and fund options into an inspiring, high-trust journey.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/web/funding-turkey.jpg", className: "col-sm-12" },
          { src: "/images/work/web/funding-turkey-02.png", className: "col-sm-6" },
          { src: "/images/work/web/funding-turkey-03.png", className: "col-sm-6" },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Inaaya Gifts, Pune.",
              project: "Web Design & Digital Strategy",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Determined to break away from cluttered, dated gifting websites, Inaaya Gifts wanted a refreshing digital presence on par with modern European brands. Set in a refined turquoise-and-silver palette, the site pairs an accessible, effortless UI with strong visual messaging—positioning the brand as an elevated, luxury-forward destination.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/web/inaaya-gift-main.webp", className: "col-sm-12" },
          { src: "/images/work/web/inaaya-gifts-01.webp", className: "col-sm-6" },
          { src: "/images/work/web/inaaya-gifts-02.webp", className: "col-sm-6" },
          { src: "/images/work/web/inaaya-gifts-03.webp", className: "col-sm-6" },
          { src: "/images/work/web/inaaya-gifts-04.webp", className: "col-sm-6" },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Isthetique (Medical Concierge, Turkey)",
              project: "Digital Strategy & Web Design",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "To disrupt the cluttered Turkish cosmetic surgery market, we moved away from clinical clichés. We engineered a high-velocity digital experience centered around a bespoke 'Medical Turquoise' palette—a strategic crossover between sterile precision and the calming Aegean Sea. This modern, high-speed interface was specifically designed to build immediate trust with a discerning global audience.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/web/isthetique-03.jpg", className: "col-sm-12" },
          { src: "/images/work/web/isthetique-04.jpg", className: "col-sm-6" },
          { src: "/images/work/web/isthetique-05.jpg", className: "col-sm-6" },
          { src: "/images/work/web/isthetique-06.jpg", className: "col-sm-6" },
          { src: "/images/work/web/isthetique-07.jpg", className: "col-sm-6" },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Fahrenheit Clinic, Annandale.",
              project: "Web Design, SEO and SMM.",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Where medical authority meets human intuition. We distilled the Fahrenheit brand into a refined digital experience that feels as personal as a consultation. Every interaction is calibrated to build patient trust through a signature, airy aesthetic that breathes life into the clinical space.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/web/fahrenheit-clinic-01.png", className: "col-sm-12" },
          { src: "/images/work/web/fahrenheit-clinic-04.jpg", className: "col-sm-6" },
          { src: "/images/work/web/fahrenheit-clinic-05.jpg", className: "col-sm-6" },
          { src: "/images/work/web/fahrenheit-clinic-08.jpg", className: "col-sm-6" },
          { src: "/images/work/web/fahrenheit-clinic-09.jpg", className: "col-sm-6" },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "GHG (Green Hill Group), Siliguri.",
              project: "Web Design, Luxury Real Estate UX & Editorial Architecture.",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Rise Above the Rush, Settle Into Stillness. For Green Hill Group (GHG), we crafted a serene, editorial real estate experience tailored to luxury homes and architectural spaces across Siliguri. Pairing refined serif typography and a forest-green-and-ivory palette with an intuitive property directory, design philosophy showcase, and architectural insights, the platform turns property discovery into a calm, high-trust journey.",
            },
          },
        ],
        gallery: [
          {
            src: "/images/work/web/ghg-mockup-v2.jpg",
            className: "col-sm-12",
          },
          {
            src: "/images/work/web/et.png",
            className: "col-sm-6",
          },
          {
            src: "/images/work/web/et2.png",
            className: "col-sm-6",
          },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Pacific Habitats, Mumbai.",
              project: "Web Design, SEO and Maintenance",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details: "Evolving an industry anchor. We translated the physical weight of real estate development into a high-density digital presence. The interface uses generous whitespace and monumental imagery to communicate the definitive legacy of Pacific Habitats to a modern investment audience.",
            },
          },
        ],
        gallery: [{ src: "/images/work/web/pacific-habitats-01.jpg", className: "col-sm-12" }],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Sonra Wellness.",
              project: "Web Design and Development.",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Crafting a sanctuary of calm online. For Sonra Wellness, we translated the brand's essence of peace, beauty, and serenity into an intuitive UI/UX—pairing warm, unhurried typography with spacious, restorative layouts that invite visitors to breathe and begin their journey with ease.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/web/sonra-wellness.webp", className: "col-sm-12" },
          { src: "/images/work/web/sonra-wellness-02.webp", className: "col-sm-6" },
          { src: "/images/work/web/sonra-wellness-03.webp", className: "col-sm-6" },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "IQ Smarthomes, Mumbai.",
              project: "Web Design, SEO and Maintenance.",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details: "Digital Architecture for Intelligent Living. For IQ, we crafted a site that feels as responsive as the homes they build. The UX is an atmospheric extension of their technology—using a dark-mode palette and crisp transitions to immerse visitors in the future of domestic luxury.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/web/iq-web-01.jpg", className: "col-sm-12" },
          { src: "/images/work/web/iq-web-05.webp", className: "col-sm-6" },
          { src: "/images/work/web/iq-web-02.webp", className: "col-sm-6" },
          { src: "/images/work/web/iq-web-03.webp", className: "col-sm-6" },
          { src: "/images/work/web/iq-web-04.webp", className: "col-sm-6" },
          { src: "/images/work/web/iq-web-06.webp", className: "col-sm-6" },
          { src: "/images/work/web/iq-web-07.webp", className: "col-sm-6" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Raghu Thomas.",
              project: "Web Design and Development.",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Capturing the 'European Fresh' aesthetic. For Raghu Thomas, we stepped away from standard photography portfolios to architect a minimalist, high-clarity digital gallery. The interface acts as a silent frame—using generous whitespace and a rhythmic grid to ensure his unique visual perspective remains the singular focus.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/web/raghu_web_new.jpg", className: "col-sm-12" },
          { src: "/images/work/web/raghu_web_2.jpg", className: "col-sm-6" },
          { src: "/images/work/web/raghu_web_3.png", className: "col-sm-6" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "AgriPro Food Industries.",
              project: "Web Design and Development.",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details: "Visualizing the global farm-to-table journey. We replaced dry data with a rich, narrative-driven hub for AgriPro. The site acts as a definitive gateway for their community-led supply chain, using an editorial layout to elevate industrial transparency into a premium brand asset.",
            },
          },
        ],
        gallery: [{ src: "/images/work/web/agri-web.jpg", className: "col-sm-12" }],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Radix Infra Pvt Ltd",
              project: "Web Design and SEO.",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Engineering immediate market authority. For Radix Infra, we bridged the gap from zero digital presence to a dominant industry showcase. We bypassed typical corporate templates to deliver a high-impact interface that redefined their stature—proving that even a new entrant can project a veteran's legacy through strategic design.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/web/radix-web-v2.jpg", className: "col-sm-12" },
          { src: "/images/work/web/radix-web-02.webp", className: "col-sm-6" },
          { src: "/images/work/web/radix-web-03.webp", className: "col-sm-6" },
          { src: "/images/work/web/radix-web-04.webp", className: "col-sm-6" },
          { src: "/images/work/web/radix-web-05.webp", className: "col-sm-6" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Navinya Arts",
              project: "Web Design",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details: "Transforming regional presence into a cohesive digital ecosystem built for long-term scalability and market engagement.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/web/navinya-arts-web-v2.jpg", className: "col-sm-12" },
          { src: "/images/work/web/navinya-arts-detail.jpg", className: "col-sm-6" },
          { src: "/images/work/web/navinya-arts-collection.jpg", className: "col-sm-6" },
        ],
      },
    ],
  },
  print: {
    title: "PRINTMEDIA",
    heroClass: "print-bg",
    sections: [
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Monarch Group",
              project: "Renaissance Luxury Campaign",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Signaling Royalty. We engineered the 'Renaissance' campaign for Monarch, using A-lister Kareena Kapoor as a high-velocity lever to dominate the luxury real estate segment. The print execution bypassed standard lifestyle templates to deliver an aura of immediate heritage and elite status in a competitive market.",
            },
          },
        ],
        gallery: [{ src: "/images/work/print/monarch.jpg", className: "col-sm-12" }],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "IQ Residences",
              project: "Smart-Home Revolution Campaign",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Challenging the Luxury Status Quo. For IQ, we introduced the revolutionary concept of Smart Homes to a traditional market. The newspaper campaign utilized strategic whitespace to create a sense of 'Visual Calm' amidst media clutter, reflecting the effortless intelligence of the residences themselves.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/print/iq-p1.jpg", className: "col-sm-6" },
          { src: "/images/work/print/iq-p2.jpg", className: "col-sm-6" },
          { src: "/images/work/print/iq-p3.jpg", className: "col-sm-6" },
          { src: "/images/work/print/iq-p4.jpg", className: "col-sm-6" },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Nirmal Bang",
              project: "Positive Wealth Connection Campaign",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Establishing Deeper Financial Connections. We bypassed typical data-heavy financial ads to connect investment decisions with life's positive moments. By running this narrative-driven campaign in key financial journals, we reached investors at a deeper emotional level, building trust through human resonance.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/print/nirmal-bang-print-02.jpg", className: "col-sm-4" },
          { src: "/images/work/print/nirmal-bang-print-01.jpg", className: "col-sm-4" },
          { src: "/images/work/print/nirmal-bang-print-03.jpg", className: "col-sm-4" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Godrej Properties",
              project: "Emotional Heritage Campaign",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Heart-of-Mumbai Resonance. For Godrej, the lever was Emotional Heritage. We engineered a print campaign that focused on making a premium brand feel intimate and personal. The creative bypassed standard corporate polish to forge a lasting emotional connection with a discerning Mumbai audience.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/print/godrej-print-ad-01.jpg", className: "col-sm-4" },
          { src: "/images/work/print/godrej-print-ad-02.jpg", className: "col-sm-4" },
          { src: "/images/work/print/godrej-print-ad-03.jpg", className: "col-sm-4" },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Doon IT City",
              project: "Silicon Valley Aesthetic Regional Launch",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "The Future of the North. We brought the 'Silicon Valley' aesthetic to a regional market, engineering a digital-first visual system for a physical landscape. The campaign signaled a definitive shift in the region's stature, positioning Doon IT City as the epicenter of a new technological era.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/print/doon2.jpg", className: "col-sm-6" },
          { src: "/images/work/print/doon1.jpg", className: "col-sm-6" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Orbit Corporation Ltd",
              project: "Corporate Financial Results Print Campaign",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Reframing the Slowdown. For Orbit Corporation Ltd, we turned a routine quarterly financial results announcement into a bold statement of confidence. Built around the classic half-full glass visual and the headline 'Some see a downturn. We see an opportunity.', the print ad communicated resilience and operational discipline in a cautious market.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/print/orbit-ad.webp", className: "col-md-6" },
        ],
      },
    ],
  },
  collateral: {
    title: "COLLATERALS",
    heroClass: "collateral-bg",
    sections: [
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "IQ Residences",
              project: "Bespoke Marketing Collateral",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "High-Impact Physical Ecosystems. For IQ, collateral wasn't just stationery—it was a tangible extension of their brand's intelligence. We engineered a cohesive visual system across every touchpoint, from golf invites to seasonal gifting, ensuring that each piece exerted a premium influence on the recipient's brand perception.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/collateral/iq-golf.jpg", className: "col-sm-12" },
          { src: "/images/work/collateral/iq-inv.jpg", className: "col-sm-6" },
          { src: "/images/work/collateral/iq-gilf-inv.jpg", className: "col-sm-6" },
          { src: "/images/work/collateral/iq-christ.jpg", className: "col-sm-12" },
          { src: "/images/work/collateral/iq-dus.jpg", className: "col-sm-6" },
          { src: "/images/work/collateral/iq-diwali.jpg", className: "col-sm-6" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "TameKnot Data Consultancy",
              project: "Digital Intent Campaign",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Clarity over Noise. For TameKnot, we engineered a high-velocity social media system that transformed complex data consulting into sharp, intent-driven visual narratives. By focusing on the 20% of messaging that drives 80% of professional engagement, we built a digital presence that signals immediate authority in the data landscape.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/social/tameknot-social-01.jpg", className: "col-sm-6" },
          { src: "/images/work/social/tameknot-social-02.jpg", className: "col-sm-6" },
          { src: "/images/work/social/tameknot-social-03.jpg", className: "col-sm-6" },
          { src: "/images/work/social/tameknot-social-04.jpg", className: "col-sm-6" },
          { src: "/images/work/social/tameknot-social-05.jpg", className: "col-sm-6" },
          { src: "/images/work/social/tameknot-social-06.jpg", className: "col-sm-6" },
          { src: "/images/work/social/tameknot-social-07.jpg", className: "col-sm-6" },
          { src: "/images/work/social/tameknot-social-08.jpg", className: "col-sm-6" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Dabur",
              project: "Madhukantha Packaging Design",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Shelf Authority Meets Ayurvedic Heritage. For Dabur Madhukantha, we engineered a packaging system that commands instant retail visibility while honoring traditional botanical trust. By pairing rich golden-honey warmth with crisp typographic hierarchy and vivid botanical illustration, every carton and bottle translates efficacy—Fast & Non-Drowsy Relief—into unmistakable shelf dominance.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/collateral/m1.webp", className: "col-sm-12" },
          { src: "/images/work/collateral/m2.webp", className: "col-sm-6" },
          { src: "/images/work/collateral/m3.webp", className: "col-sm-6" },
          { src: "/images/work/collateral/m4.webp", className: "col-sm-12" },
        ],
      },
    ],
  },
  exploits: {
    title: "PROACTIVITY",
    heroClass: "exploit-bg",
    sections: [
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Lexus Cars",
              project: "Aggressive Masculine Campaign",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Provocative Displacement. We engineered an aggressive, masculine campaign for Lexus that rejected standard automotive luxury. By using jarring, philosophical headlines—'It is dangerous to be a man,' 'A woman is a big lie'—we built a high-velocity brand aura that signals raw power and unfiltered dominance in the city landscape.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/exploits/lexus-01.webp", className: "col-sm-4" },
          { src: "/images/work/exploits/lexus-02.webp", className: "col-sm-4" },
          { src: "/images/work/exploits/lexus-03.webp", className: "col-sm-4" },
        ],
      },
      {
        isOdd: true,
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Tata Aria",
              project: "Safety Narrative Campaign",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Neil French-Style Narrative. For Tata Aria, we tackled the 'Safety vs. Fate' paradox. With the headline 'Engineers design the car, God gets all the credit,' we engineered a provocative tribute to structural integrity—reminding drivers that survival is a triumph of engineering precision, delivered with a sophisticated, world-class copy edge.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/exploits/aria.webp", className: "col-sm-12" },
          { src: "/images/work/exploits/aria-1.webp", className: "col-sm-6" },
          { src: "/images/work/exploits/aria-2.webp", className: "col-sm-6" },
        ],
      },
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "Parker Pens",
              project: "Precision Wordplay Campaign",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "The Strategic Ink. For Parker, we bypassed standard utility to focus on the 'Reason to Write.' Through high-velocity wordplay, we engineered a campaign that targets the precision of the mind as much as the hand—positioning Parker as the definitive lever for high-impact communication for writers of every discipline.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/exploits/parker-bulwer-lytton.webp", className: "col-sm-6" },
          { src: "/images/work/exploits/parker-blank-paper.webp", className: "col-sm-6" },
        ],
      },
    ],
  },
  uiux: {
    title: "UI / UX",
    heroClass: "uiux-bg",
    sections: [
      {
        introColumns: [
          {
            type: "text",
            className: "col-sm-6",
            content: {
              client: "HotelInsight",
              project: "Mobile App UI/UX & Iconography",
            },
          },
          {
            type: "text",
            className: "col-sm-6",
            content: {
              details:
                "Clarity at Every Touchpoint. For HotelInsight, we crafted a clean, high-contrast mobile interface and scalable app icon system. By pairing crisp geometric iconography across every iOS and Android resolution with frictionless authentication flows in both light and brand-blue themes, the product delivers effortless usability from the very first tap.",
            },
          },
        ],
        gallery: [
          { src: "/images/work/uiux/hotelinsight-00.webp", className: "col-sm-12" },
          { src: "/images/work/uiux/hotelinsight-01.jpg", className: "col-sm-6" },
          { src: "/images/work/uiux/hotelinsight-02.jpg", className: "col-sm-6" },
          { src: "/images/work/uiux/hotelinsight-03.png", className: "col-sm-6" },
          { src: "/images/work/uiux/hotelinsight-05.png", className: "col-sm-6" },
          { src: "/images/work/uiux/hotelinsight-04.png", className: "col-sm-12" },
          { src: "/images/work/uiux/hotelinsight-06.webp", className: "col-sm-6" },
          { src: "/images/work/uiux/hotelinsight-07.webp", className: "col-sm-6" },
          { src: "/images/work/uiux/hotelinsight-08.webp", className: "col-sm-12 border" },
        ],
      },
    ],
  },
};
