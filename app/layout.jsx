import { Geist } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
export const metadata = {
  metadataBase: new URL("https://dhimanenterprise.in"),
  title: {
    default: "Dhiman Enterprises | Architectural Interiors & Manufacturing",
    template: "%s | Dhiman Enterprises",
  },
  description: "Design, production, finishing and execution under one roof.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="font-sans antialiased">
        <SmoothScrollProvider>
          <Navbar />
          <main className="pt-20 overflow-hidden">{children}</main>
          <Footer />
          <ScrollToTop />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
