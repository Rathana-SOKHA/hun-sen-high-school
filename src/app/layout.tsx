import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import { Footer, Header } from "@/components/site-shell";
import schoolLogo from "@/assets/school-logo.png";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hun Sen Phnom Kravanh High School | Learn with purpose. Grow together.",
    template: "%s | Hun Sen Phnom Kravanh High School",
  },
  description:
    "Discover Hun Sen Phnom Kravanh High School in Pursat, Cambodia—a caring school community where students build strong foundations and grow with confidence.",
  icons: {
    icon: schoolLogo.src,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={openSans.variable} data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
