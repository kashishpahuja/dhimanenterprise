import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--serif",
});

const sans = Montserrat({
  subsets: ["latin"],
  weight: ["300", "500"],
  variable: "--sans",
});

export const metadata = {
  title: "Dhiman Enterprises | Coming soon",
  description: "Architectural interiors and manufacturing. Our new website is coming soon.",
  metadataBase: new URL("https://dhimanenterprise.in"),
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}