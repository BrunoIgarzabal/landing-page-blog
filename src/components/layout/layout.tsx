import { PropsWithChildren } from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { Inter, PT_Sans_Caption } from "next/font/google";
import { CTASection } from "@/templates/landing-page/sections";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});
const ptSansCaption = PT_Sans_Caption({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-sans",
});

export function Layout({ children }: PropsWithChildren) {
  return (
    <div
      className={`${ptSansCaption.className} ${inter.className} font-family-inter antialiased relative flex min-h-screen flex-col dark`}
    >
      <Header />
      <main className="flex-1 flex flex-col mt-10 mb-12">{children}</main>
      <CTASection />
      <Footer />
    </div>
  );
}
