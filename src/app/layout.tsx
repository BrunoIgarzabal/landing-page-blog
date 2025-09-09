import { PropsWithChildren } from "react";

import "@/styles/globals.css";

import { Layout } from "@/components/layout";

export const metadata = {
  title: "Site.Set",
  description: "A blog page",
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="pt-BR">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
