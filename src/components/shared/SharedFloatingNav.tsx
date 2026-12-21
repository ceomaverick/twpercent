/**
 * @component SharedFloatingNav
 * @page Shared
 * @description Floating navigation bar that appears on scroll for quick access to main pages.
 * @shared true
 * @props none
 */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SharedFloatingNav = () => {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // Show only on /work pages once verified
  if (!mounted || !pathname.startsWith("/work")) return null;

  const categories = [
    { name: "Identity", href: "/work/logo" },
    { name: "Brochures", href: "/work/brochure" },
    { name: "Web", href: "/work/websites" },
    { name: "UI/UX", href: "/work/uiux" },
    { name: "Print", href: "/work/print" },
    { name: "Collateral", href: "/work/collateral" },
    { name: "Exploits", href: "/work/exploits" },
  ];

  return (
    <div className="sticky top-[56px] md:top-[77px] z-40 w-full bg-white/95 backdrop-blur-md border-b border-neutral-200 py-3">
      <nav className="container flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-1 md:gap-2 w-full md:w-auto">
          {categories.map((cat) => {
            const isActive = pathname === cat.href;
            return (
              <Link
                key={cat.href}
                href={cat.href}
                className={`
                  relative px-3 md:px-4 py-1.5 rounded-full text-[12px] uppercase whitespace-nowrap transition-all duration-300 ease-out
                  ${isActive 
                    ? "bg-black text-white shadow-sm" 
                    : "text-neutral-600 hover:bg-black/5 hover:text-black"
                  }
                `}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center text-[12px] uppercase tracking-[1px] text-neutral-600 hover:text-black whitespace-nowrap transition-colors duration-300"
        >
          Start a Project →
        </Link>
      </nav>
    </div>
  );
};

export default SharedFloatingNav;


