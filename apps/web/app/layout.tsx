import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Poppins:wght@300;400;500;600;700;800&family=Caveat:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-ivory text-charcoal">
        {children}
      </body>
    </html>
  );
}
