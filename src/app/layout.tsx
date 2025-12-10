import type { Metadata } from "next";
import "./globals.css";
import Cursor from "../components/Cursor";

export const metadata: Metadata = {
  title: "ERB - Plus de 50 ans d'infrastructures stratégiques",
  description: "ERB est le partenaire de référence des projets structurants dans les domaines du transport, de l'énergie, de l'hydraulique et de l'industrie.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        {children}
        <Cursor />
      </body>
    </html>
  );
}

