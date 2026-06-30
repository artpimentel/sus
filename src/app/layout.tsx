import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "@/styles/globals.css";

import styles from "./layout.module.css";
import { ScreeningProvider } from "./provider";

export const metadata: Metadata = {
  title: "Projeto SUS - Triagem",
  description: "Fluxo de triagem do Projeto SUS",
};

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-quicksand",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={quicksand.variable}>
        <main className={styles.container}>
          <ScreeningProvider>
            {children}
          </ScreeningProvider>
        </main>
      </body>
    </html>
  );
}
