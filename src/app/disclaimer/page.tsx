import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Disclaimer for TwentyPercent Designs.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <main className="pt-[100px] md:pt-[120px] pb-[80px] bg-white">
      <div className="container max-w-3xl">
        <h1 className="text-2xl md:text-4xl font-[200] uppercase tracking-wide text-[#111] mb-8">
          Disclaimer
        </h1>
        <div className="space-y-5 text-[16px] leading-[1.8] font-[300] text-[#444]">
          <p>
            The information, portfolio samples, and case studies presented on TwentyPercent Designs
            are provided for general informational and illustrative purposes only.
          </p>
          <p>
            While we strive to keep all project details and service descriptions accurate and
            up to date, we make no representations or warranties of any kind, express or implied,
            regarding completeness, accuracy, or suitability for any specific purpose.
          </p>
          <p>
            All client trademarks, logos, and brand assets displayed in our portfolio remain the
            property of their respective owners and are shown solely to demonstrate work
            completed by TwentyPercent Designs.
          </p>
        </div>
      </div>
    </main>
  );
}
