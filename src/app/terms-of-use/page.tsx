import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for TwentyPercent Designs.",
  alternates: {
    canonical: "/terms-of-use",
  },
};

export default function TermsOfUsePage() {
  return (
    <main className="pt-[100px] md:pt-[120px] pb-[80px] bg-white">
      <div className="container max-w-3xl">
        <h1 className="text-2xl md:text-4xl font-[200] uppercase tracking-wide text-[#111] mb-8">
          Terms of Use
        </h1>
        <div className="space-y-5 text-[16px] leading-[1.8] font-[300] text-[#444]">
          <p>
            By accessing and using the TwentyPercent Designs website, you agree to comply with
            these Terms of Use and all applicable laws and regulations.
          </p>
          <p>
            All original content, designs, copy, graphics, and code on this website are the
            intellectual property of TwentyPercent Designs unless otherwise stated. You may not
            reproduce, redistribute, or repurpose any material without prior written permission.
          </p>
          <p>
            We reserve the right to update or modify these terms at any time without prior notice.
            Continued use of the site constitutes acceptance of any changes.
          </p>
        </div>
      </div>
    </main>
  );
}
