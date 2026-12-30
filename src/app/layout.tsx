import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PetaGuncang | Middle-Mile Decision Support",
  description: "Prototipe pendukung keputusan optimasi transportasi middle-mile untuk Kategori 3 Garudafood IDEAVerse 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
