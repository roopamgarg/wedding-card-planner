import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Invitee — End-to-End Wedding Invitation Management",
  description:
    "Manage wedding invitations with ease. Invitee brings guests, events, invitations, sharing, updates, and RSVPs into one organized workflow.",
  keywords: [
    "wedding invitation",
    "RSVP tracker",
    "guest list manager",
    "wedding cards",
    "digital invites",
    "Indian wedding planning",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable} ${playfair.variable}`}>
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans">
        {children}
      </body>
    </html>
  );
}
