import type { Metadata } from "next";
import { Footer, Header } from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Phnom Kravanh High School | Learn with purpose. Grow together.",
    template: "%s | Phnom Kravanh High School",
  },
  description:
    "Discover Phnom Kravanh High School in Pursat, Cambodia—a caring school community where students build strong foundations and grow with confidence.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
