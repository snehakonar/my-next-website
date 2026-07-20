import BecomeAPartOfCommunitySection from "@/components/shared/BeconeAPartOfCommunitySection";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use | Labandhar Annapurna Welfare Association",
};

export default function TermsOfUsePage() {
  return (
    <div>
      <section className="py-16 px-6 md:px-4">
        <div className="w-full md:w-container md:mx-auto">
          {/* Header Section */}
          <div className="text-center flex flex-col gap-6 border-b border-300 pb-10">
            <h1 className="text-[32px] font-bold">Terms of Use</h1>
            <div className="space-y-2">
              <p className="text-[20px] font-semibold">Labandhar Annapurna Welfare Association (lawango.org)</p>
              <p className="text-gray-600">Effective Date: 24th March 2026</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-12 text-gray-800">
            
            {/* 1. Introduction */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">1. Introduction and Acceptance of Terms</h2>
              <p>
                Welcome to Labandhar Annapurna Welfare Association (lawango.org) (“we,” “our,” or “the Association”).
              </p>
              <p>
                Labandhar Annapurna Welfare Association is a legally registered society under the <strong>West Bengal Societies Registration Act, 1961</strong>, with Registration No. <strong>S0023731 of 2021–2022</strong>, registered on 3rd January 2022 in Purba Bardhaman, West Bengal, India.
              </p>
              <p>These Terms govern your use of our website and services related to:</p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>Environmental awareness</li>
                <li>Forest and biodiversity conservation</li>
                <li>Community development and participation</li>
              </ul>
              <p>By accessing or using this website, you agree to these Terms.</p>
            </div>

            {/* 2. Nature of Services */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">2. Nature of Services</h2>
              <p>Our website provides educational and awareness content, information about environmental initiatives, and opportunities to support the Association.</p>
              
              <div className="pl-4 space-y-4">
                <h3 className="font-bold">a. Donation Request Facility</h3>
                <p>Users may express interest in donating by filling out a request form. <strong>Important:</strong> Submission of the form does NOT constitute a completed donation. The Association will contact the user separately to facilitate the process.</p>
                
                <h3 className="font-bold">b. Collaboration and Membership Forms</h3>
                <p>We provide forms for individuals (membership/volunteering) and organizations (partnerships). Submission does not guarantee acceptance and is subject to review by the Association.</p>
              </div>
            </div>

            {/* 3. Eligibility & 4. Responsibilities */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h2 className="text-[24px] font-semibold">3. Eligibility</h2>
                <ul className="list-disc list-inside space-y-1">
                  <li>You are at least 18 years old or supervised.</li>
                  <li>You have legal authority to provide info.</li>
                  <li>You comply with applicable Indian laws.</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h2 className="text-[24px] font-semibold">4. User Responsibilities</h2>
                <p>Users must provide accurate information and use the site for lawful, ethical purposes aligned with environmental conservation.</p>
              </div>
            </div>

            {/* 5. Financials & 6. Partnerships */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">5. Donations and Financial Interactions</h2>
              <p>Filling out a form is an expression of interest only. The Association reserves the right to decline any donation. We are not responsible for errors in user-provided contact details.</p>
              
              <h2 className="text-[24px] font-semibold pt-4">6. Collaboration and Membership Policy</h2>
              <p>Form submission does not create a legal partnership. The Association may accept, reject, or defer any request at its discretion.</p>
            </div>

            {/* 7. IP & 8. Prohibited Uses */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">7. Intellectual Property Rights</h2>
              <p>All content (materials, images, logos) is owned by Labandhar Annapurna Welfare Association. Personal sharing for awareness is permitted; commercial use is strictly prohibited.</p>
              
              <h2 className="text-[24px] font-semibold pt-4">8. Prohibited Uses</h2>
              <p>You agree not to use the site for unlawful activities, submit malicious software, or misrepresent your affiliation with the NGO.</p>
            </div>

            {/* 9. Disclaimer & 10. Liability */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">9. Disclaimer of Warranties</h2>
              <p>The website is provided on an “as is” basis. We do not guarantee uninterrupted operation or immediate responses to form submissions.</p>

              <h2 className="text-[24px] font-semibold pt-4">10. Limitation of Liability</h2>
              <p>We are not liable for any damages arising from website use or issues related to communication delays or errors.</p>
            </div>

            {/* 11. Third Party */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">11. Third-Party Services (Google Forms)</h2>
              <p>We may use third-party platforms like Google Forms. By submitting, you acknowledge that your data is processed by these platforms subject to their privacy practices.</p>
            </div>

            {/* 14. Law & 15. Legal Status */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 space-y-4">
              <h2 className="text-[24px] font-semibold">14. Governing Law and Jurisdiction</h2>
              <p>
                These Terms are governed by the laws of India. Jurisdiction: 
                <Link href="https://purbabardhaman.nic.in/" className="text-cc-secondary underline ml-1">
                  Purba Bardhaman, West Bengal
                </Link>.
              </p>
              
              <h2 className="text-[20px] font-semibold pt-2">15. Legal Status Disclosure</h2>
              <p className="text-sm">
                Registered under: West Bengal Societies Registration Act, 1961<br />
                Registration No.: S0023731 of 2021–2022 | Date: 3 January 2022<br />
                Authority: Joint Registrar, Purba Bardhaman
              </p>
            </div>

            {/* 16. Contact */}
            <div className="space-y-4">
              <h2 className="text-[24px] font-semibold">16. Contact Information</h2>
              <p>
                Organization: Labandhar Annapurna Welfare Association<br />
                Website: <Link href="https://lawango.org" className="underline">lawango.org</Link><br />
                Email: {" "}
                <Link href="mailto:contact@lawango.org" className="text-cc-secondary underline">contact@lawango.org</Link>, {" "}
                <Link href="mailto:laanweas2021@gmail.com" className="text-cc-secondary underline">laanweas2021@gmail.com</Link>
              </p>
            </div>

            {/* 17. Acknowledgment */}
            <div className="pt-6 border-t border-300 italic text-center text-gray-600">
              <p>By using this website or submitting any form, you agree to these Terms and support the mission of environmental and community welfare.</p>
            </div>

          </div>
        </div>
      </section>

      {/* <BecomeAPartOfCommunitySection /> */}
    </div>
  );
}