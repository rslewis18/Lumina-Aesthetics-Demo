import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://lumina-aesthetics-demo.vercel.app"),
  title: "Lumina Aesthetics | Fictional Med Spa Demo",
  description:
    "A fictional premium med spa demonstration website by Backend Brilliance showcasing conversion-focused design, booking UX, and trust-building content.",
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Lumina Aesthetics | Fictional Med Spa Demo",
    description:
      "Luxury medical aesthetics demo site for consultation-focused med spa marketing.",
    type: "website",
    images: ["/images/lumina-hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
