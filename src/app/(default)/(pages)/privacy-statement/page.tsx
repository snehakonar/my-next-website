import BecomeAPartOfCommunitySection from "@/components/shared/BeconeAPartOfCommunitySection";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Labandhar Annapurna Welfare Association",
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <section className="py-16">
        <div className="mx-4 md:mx-auto md:w-container px-3 max-w-screen">
          <div className="text-center flex flex-col gap-6 border-b border-gray-300 pb-10">
            <h1 className="text-4xl md:text-5xl font-bold font-serif">
              Privacy Policy
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-700">
              Labandhar Annapurna Welfare Association (lawango.org)
            </h2>
            <p className="text-lg font-secondary text-gray-500">
              Effective Date: 24th March 2026
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-10 text-gray-800 leading-relaxed">
            
            {/* Section 1 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">1. Introduction</p>
              <p>
                Labandhar Annapurna Welfare Association (“we,” “our,” or “the Association”) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use lawango.org.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">2. Information We Collect</p>
              <p>We may collect the following types of information:</p>
              
              <div className="ml-4 space-y-4">
                <div>
                  <p className="text-[20px] font-semibold">a. Personal Information</p>
                  <p className="mb-2">When you fill out forms (donation, membership, collaboration), we may collect:</p>
                  <ul className="list-disc list-inside pl-4 space-y-1">
                    <li>Name</li>
                    <li>Email address</li>
                    <li>Phone number</li>
                    <li>Address</li>
                    <li>Organization details (if applicable)</li>
                  </ul>
                </div>

                <div>
                  <p className="text-[20px] font-semibold">b. Voluntary Information</p>
                  <p className="mb-2">Information you choose to provide, including:</p>
                  <ul className="list-disc list-inside pl-4 space-y-1">
                    <li>Donation intent details</li>
                    <li>Messages or queries</li>
                    <li>Participation interests</li>
                  </ul>
                </div>

                <div>
                  <p className="text-[20px] font-semibold">c. Technical Data</p>
                  <ul className="list-disc list-inside pl-4 space-y-1">
                    <li>IP address</li>
                    <li>Browser type</li>
                    <li>Device information</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">3. How We Use Your Information</p>
              <p>We use your information to:</p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>Respond to donation requests</li>
                <li>Contact you for donation processing</li>
                <li>Review membership and collaboration applications</li>
                <li>Communicate about activities and initiatives</li>
                <li>Improve our website and services</li>
              </ul>
            </div>

            {/* Section 4 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">4. Donation Information</p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>Submitting a donation form is only an expression of interest</li>
                <li>We will contact you separately for completing donations</li>
                <li>We do NOT collect payment details directly on the website</li>
              </ul>
            </div>

            {/* Section 5 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">5. Third-Party Services</p>
              <p>We use third-party tools such as Google Forms to collect data. By submitting forms, you acknowledge that:</p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>Your data may be processed by third-party platforms</li>
                <li>Their privacy policies apply alongside ours</li>
                <li>We are not responsible for third-party data handling practices.</li>
              </ul>
            </div>

            {/* Section 6 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">6. Data Sharing</p>
              <p>We do NOT sell, rent, or trade your personal data. We may share information only:</p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>With authorized members of the Association</li>
                <li>When required by law</li>
              </ul>
            </div>

            {/* Section 7 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">7. Data Security</p>
              <p>We take reasonable measures to protect your data, but:</p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>No system is 100% secure</li>
                <li>Users share information at their own risk</li>
              </ul>
            </div>

            {/* Section 8 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">8. Your Rights</p>
              <p>You have the right to:</p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>Request access to your data</li>
                <li>Request correction or deletion</li>
                <li>Withdraw consent</li>
              </ul>
              <p className="mt-2">Contact us to exercise these rights.</p>
            </div>

            {/* Section 9 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">9. Data Retention</p>
              <p>We retain your information only as long as necessary for:</p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>Communication</li>
                <li>Operational purposes</li>
                <li>Legal obligations</li>
              </ul>
            </div>

            {/* Section 10 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">10. Children’s Privacy</p>
              <p>We do not knowingly collect data from individuals under 18 without parental consent.</p>
            </div>

            {/* Section 11 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">11. Changes to Privacy Policy</p>
              <p>We may update this policy from time to time.</p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>Changes will be posted on this page</li>
                <li>Continued use indicates acceptance</li>
              </ul>
            </div>

            {/* Section 12 */}
            <div className="space-y-4">
              <p className="text-[24px] font-bold font-serif">12. Contact Us</p>
              <div className="space-y-2">
                <p>
                  <strong>Website:</strong>{" "}
                  <Link href="https://lawango.org" className="text-[#2e7d32] hover:underline">
                    lawango.org
                  </Link>
                </p>
                <p>
                  <strong>Organization:</strong> Labandhar Annapurna Welfare Association
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <Link href="mailto:contact@lawango.org" className="text-[#2e7d32] hover:underline">
                    contact@lawango.org
                  </Link>
                  {", "}
                  <Link href="mailto:laanweas2021@gmail.com" className="text-[#2e7d32] hover:underline">
                    laanweas2021@gmail.com
                  </Link>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* I left this component here just in case your layout relies on it at the bottom! */}
      {/* <BecomeAPartOfCommunitySection /> */}
    </div>
  );
}