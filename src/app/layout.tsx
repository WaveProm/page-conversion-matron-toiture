import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matron Construction",
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
  <html lang="fr">
    <body className="min-h-dvh bg-white text-[#1d1d1f] antialiased">
      {children}
    </body>
  </html>
);

export default RootLayout;
