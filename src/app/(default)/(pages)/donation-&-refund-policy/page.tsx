import BecomeAPartOfCommunitySection from "@/components/shared/BeconeAPartOfCommunitySection";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Donation & Refund Policy | Labandhar Annapurna Welfare Association",
  description: "Learn about the donation process, usage of funds, and refund policies for the Labandhar Annapurna Welfare Association.",
};

export default function DonationPolicyPage() {
  return (
    <div>
      <section className="py-16 px-6 md:px-4">
        <div className="w-full md:w-container md:mx-auto">
          
          {/* Header Section */}
          <div className="text-center flex flex-col gap-6 border-b border-300 pb-10">
            <h1 className="text-[32px] font-bold">Donation & Refund Policy</h1>
            <div className="space-y-2">
              <p className="text-[20px] font-semibold">Labandhar Annapurna Welfare Association (lawango.org)</p>
              <p className="text-gray-600">Effective Date: 24th March 2026</p>
            </div>
          </div>

          {/* Content Section */}
          <div className="mt-10 flex flex-col gap-10 text-gray-800">
            
            {/* 1. Introduction */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">1. Introduction</h2>
              <p>This policy outlines how donations are requested, processed, and handled by the Association.</p>
            </div>

            {/* 2. Request Process & 5. Payment Process (Grouped logically) */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50/50 p-6 rounded-lg border border-blue-100 space-y-3">
                <h2 className="text-[20px] font-semibold">2. Donation Request Process</h2>
                <ul className="list-disc list-inside space-y-1">
                  <li>Users submit a donation request form on the website.</li>
                  <li><strong>This form is NOT a payment gateway.</strong></li>
                  <li>The Association will contact the donor to complete the donation.</li>
                </ul>
              </div>
              
              
            </div>

            {/* 3. Voluntary Contributions & 4. Acceptance */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h2 className="text-[24px] font-semibold">3. Voluntary Contributions</h2>
                <p>All donations are:</p>
                <ul className="list-disc list-inside pl-4 space-y-1">
                  <li>Voluntary</li>
                  <li>Made without expectation of return or compensation</li>
                  <li>Used for environmental and community initiatives</li>
                </ul>
              </div>
              
              
            </div>
            <div className="space-y-4">
                <h2 className="text-[24px] font-semibold">4. Acceptance of Donations</h2>
                <p>We reserve the right to:</p>
                <ul className="list-disc list-inside pl-4 space-y-1">
                  <li>Accept or decline any donation</li>
                  <li>Verify donor information before processing</li>
                </ul>
              </div>
            <div className="bg-blue-50/50 p-6 rounded-lg border border-blue-100 space-y-3">
                <h2 className="text-[20px] font-semibold">5. Payment Process</h2>
                <p>Donations are completed outside the website through communication with the donor.</p>
                <p className="font-medium mt-2">We do not:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Process payments directly on the website.</li>
                  <li>Store financial or banking details online.</li>
                </ul>
              </div>

            {/* 6. Refund Policy (Emphasized for clarity) */}
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-gray-400 space-y-4">
              <h2 className="text-[24px] font-semibold">6. Refund Policy</h2>
              <p><strong>Donations once completed are generally non-refundable.</strong></p>
              <p>Refunds may be considered only in exceptional cases such as:</p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>Duplicate transactions</li>
                <li>Technical or administrative errors</li>
              </ul>
              <p className="text-red-600 font-medium mt-2">
                * Refund requests must be submitted within 7 days of donation.
              </p>
            </div>

            {/* 7. Use of Funds & 8. Transparency */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h2 className="text-[24px] font-semibold">7. Use of Funds</h2>
                <p>Donations are used for:</p>
                <ul className="list-disc list-inside pl-4 space-y-1">
                  <li>Forest and environmental conservation</li>
                  <li>Awareness programs</li>
                  <li>Community development initiatives</li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-[24px] font-semibold">8. Transparency</h2>
                <p>We strive to maintain transparency in our activities, but:</p>
                <ul className="list-disc list-inside pl-4 space-y-1">
                  <li>We do not guarantee allocation to a specific project unless explicitly stated.</li>
                </ul>
              </div>
            </div>

            {/* 9. Contact */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 space-y-4 mt-4">
              <h2 className="text-[24px] font-semibold">9. Contact for Donation Queries</h2>
              <p>For donation-related issues, please reach out to us:</p>
              <p>
                Organization: Labandhar Annapurna Welfare Association<br />
                Email: {" "}
                <Link href="mailto:contact@lawango.org" className="text-cc-secondary underline">contact@lawango.org</Link>, {" "}
                <Link href="mailto:laanweas2021@gmail.com" className="text-cc-secondary underline">laanweas2021@gmail.com</Link>
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}