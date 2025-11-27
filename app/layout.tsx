import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: 'Semeando Esperança',
  description: 'Projeto solidário',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        {children}
      </body>
    </html>
  );
}