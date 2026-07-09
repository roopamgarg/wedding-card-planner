import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins, Caveat } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-handwritten",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Invitee — End-to-End Wedding Invitation Management",
  description:
    "Manage wedding invitations with ease. Invitee brings guests, events, invitations, sharing, updates, and RSVPs into one organized workflow. No more messy spreadsheets or chaotic family WhatsApp groups.",
  keywords: "wedding invitation, RSVP tracker, guest list manager, wedding cards, digital invites, Indian wedding planning",
  authors: [{ name: "Invitee Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${poppins.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal">
        {children}
      </body>
    </html>
  );
}
