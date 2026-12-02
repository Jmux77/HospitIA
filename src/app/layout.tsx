import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HospitIA — L'hospitalité augmentée",
  description: "Assistant IA multi-métiers pour les professionnels de l'hôtellerie.",
  applicationName: "HospitIA"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
