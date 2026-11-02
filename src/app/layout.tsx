import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calculateur",
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
  <html lang="fr">
    <body>{children}</body>
  </html>
);

export default RootLayout;
