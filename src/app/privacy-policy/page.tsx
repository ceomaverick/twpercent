import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for TwentyPercent Designs.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="pt-[100px] md:pt-[120px] pb-[80px] bg-white">
      <div className="container max-w-3xl">
        <h1 className="text-2xl md:text-4xl font-[200] uppercase tracking-wide text-[#111] mb-8">
          Privacy Policy
        </h1>
        <div className="space-y-5 text-[16px] leading-[1.8] font-[300] text-[#444]">
          <p>
            TwentyPercent Designs respects your privacy. Any personal information you share with
            us—such as your name, email address, phone number, or project details submitted
            through our contact channels—is used solely to respond to your inquiry and deliver
            requested services.
          </p>
          <p>
            We do not sell, rent, or trade your personal information to third parties. Basic
            analytics or server logs may be collected to monitor site performance and reliability.
          </p>
          <p>
            If you have any questions about how your data is handled or would like your
            information removed, please reach out to us via the Contact page.
          </p>
        </div>
      </div>
    </main>
  );
}
