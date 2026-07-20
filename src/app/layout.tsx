import type { Metadata } from "next";
import { Yeseva_One } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

// 1. Load the font with the specific variable name
const yeseva = Yeseva_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-yeseva", // Simplified variable name
});

export const metadata: Metadata = {
  title: "Labandhar Annapurna Welfare Association",
  description: "🌿 Preserving the tropical forest, wildlife, and culture of Purba & Paschim Bardhaman. Support Labandhar Annapurna Welfare Association in our mission to protect this ecosystem. 🐯",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // ADDED: className="scroll-smooth" to make anchor links glide instead of jump
    <html lang="en" className="scroll-smooth">
      <body
        // 2. Apply the variable AND the font class to the body
        className={`${yeseva.variable} font-primary text-dark select-none`}
      >
        {children}
      </body>
      <Script id="prevent-rightclick">
        {`const body = window.document.body;
        function call() {
          body.addEventListener("contextmenu", (event) => event.preventDefault());
        }
        call();`}
      </Script>
      <GoogleAnalytics gaId="G-RDXH8X5YKS" />
    </html>
  );
}