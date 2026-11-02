import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calculateur",
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
  <html lang="fr">
    <body className="min-h-dvh bg-neutral-950 text-white antialiased">
      {children}
    </body>
  </html>
);

export default RootLayout;
