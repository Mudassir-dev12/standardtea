import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Standard Tea Pakistan | Setting the Standard in Tea Since 1983",
  description:
    "Discover Pakistan's trusted chai brand since 1983. Shop Prime Mixture Tea, Danedar Tea, Standard Elaichi Tea, Ogni Instant Tea Whitener, and Chocolate Tea with nationwide delivery.",
  keywords: [
    "Standard Tea Pakistan",
    "Pakistani Chai",
    "Prime Mixture Tea",
    "Danedar Tea",
    "Elaichi Tea",
    "Kashmiri Tea",
    "Green Tea Pakistan",
  ],
  openGraph: {
    title: "Standard Tea Pakistan | Setting the Standard in Tea Since 1983",
    description:
      "Premium tea packets, cardamom blends, and artisan infusions crafted for Pakistan's finest cups since 1983.",
    type: "website",
    locale: "en_PK",
    siteName: "Standard Tea Pakistan",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FBF7E9] text-[#1A1A1A] selection:bg-[#0F5132] selection:text-[#FBF7E9]">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
