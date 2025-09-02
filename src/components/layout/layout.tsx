import { PropsWithChildren } from "react";
import { Header } from "../header";
import { Footer } from "../footer";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export function Layout({ children }: PropsWithChildren) {
  return (
    <div
      className={`${inter.className} antialiased relative flex min-h-screen flex-col dark`}
    >
      <Header />
      <main className="flex-1 flex flex-col mb-12">{children}</main>
      <Footer></Footer>
    </div>
  );
}
