/**
 * @component SharedFooter
 * @page Shared
 * @description Site footer with logo, address, navigation links, and social media icons.
 * @shared true
 * @props none
 */
import Link from "next/link";
import Image from "next/image";

const SharedFooter = () => {
  return (
    <>
      <footer className="bg-[#f9f9f9] py-[70px] pb-[40px] border-t border-[#eee]">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-[3fr_3fr_2fr_2fr] gap-8">
            {/* Logo and Copyright */}
            <div className="col-span-2 md:col-span-1 text-center md:text-left">
              <Image quality={95}
                src="/icons/twenty-nav-logo.svg"
                alt="TwentyPercent Logo"
                width={170}
                height={68}
                className="mx-auto md:mx-0 opacity-95"
                style={{ width: '170px', height: 'auto' }}
                loading="lazy"
                decoding="async"
                sizes="170px"
              />
              <div className="md:w-[170px] text-center">
                <p className="mt-[25px] text-[15px] font-[300] leading-[1.6] text-[#444]">
                  Copyright © 2017. <br />
                  All rights reserved.
                </p>
              </div>
            </div>

            {/* Address & Contact Sections */}
            <div className="col-span-2 md:col-span-1 grid grid-cols-2 md:block gap-6">
              <div className="md:mb-8">
                <h5 className="font-[500] text-[#111] pb-[10px] uppercase text-[14px] tracking-[1px]">ADDRESS</h5>
                <p className="text-[15px] font-[300] leading-[1.6] text-[#444]">
                  TWENTYPERCENT, <br />
                  Jui-Kamothe, Sector 7, <br />
                  Kamothe, NM 410209
                </p>
              </div>
              <div>
                <h5 className="font-[500] text-[#111] pb-[10px] uppercase text-[14px] tracking-[1px]">CONTACT</h5>
                <p className="text-[15px] font-[300] leading-[1.6] text-[#444]">
                  (+091) 88790 94014 <br />
                  (+091) 98339 43688 <br />
                  <span className="mt-1 block">info@twentypercent.in</span>
                </p>
              </div>
            </div>

            {/* Navigation Links */}
            <div>
              <h5 className="font-[500] text-[#111] pb-[15px] uppercase text-[14px] tracking-[1px]">NAVIGATION</h5>
              <ul className="list-none pt-[5px]">
                {[
                  { label: "Home", href: "/" },
                  { label: "Services", href: "/services" },
                  { label: "Work", href: "/work" },
                  { label: "About", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ].map((link) => (
                  <li key={link.href} className="py-[6px]">
                    <Link href={link.href} className="group inline-flex items-center gap-2 text-[#444] font-[400] text-[15px] hover:text-black transition-colors">
                      <svg className="w-3 h-3 text-[#999] group-hover:text-black transition-all duration-200 group-hover:translate-x-[3px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Work Links */}
            <div>
              <h5 className="font-[500] text-[#111] pb-[15px] uppercase text-[14px] tracking-[1px]">PORTFOLIO</h5>
              <ul className="list-none pt-[5px]">
                {[
                  { label: "Websites", href: "/work/websites" },
                  { label: "Identity", href: "/work/identity" },
                  { label: "Print", href: "/work/print" },
                  { label: "Brochure", href: "/work/brochure" },
                  { label: "Exploits", href: "/work/exploits" },
                ].map((work) => (
                  <li key={work.href} className="py-[6px]">
                    <Link href={work.href} className="group inline-flex items-center gap-2 text-[#444] font-[400] text-[15px] hover:text-black transition-colors">
                      <svg className="w-3 h-3 text-[#999] group-hover:text-black transition-all duration-200 group-hover:translate-x-[3px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                      {work.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>

      <div className="bg-[#eee] border-t border-[#e5e5e5]">
        <div className="container">
          <div className="flex flex-wrap text-center md:text-left">
            <div className="w-full md:w-1/2">
              <p className="text-[#666] text-[13px] py-[20px]">
                <Link href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
                {" | "}
                <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                {" | "}
                <Link href="/terms-of-use" className="hover:text-white transition-colors">Terms of Use</Link>
              </p>
            </div>
            <div className="w-full md:w-1/2 text-center md:text-right">
              <p className="text-[#666] text-[13px] py-[20px]">
                Made with <i className="ion-heart text-red-500/70" aria-hidden="true"></i> by{" "}
                <a
                  href="http://www.avinashdeshmukh.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black transition-colors"
                >
                  Avinash Deshmukh
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SharedFooter;


