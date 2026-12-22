import type { Metadata } from "next";
import Navbar from "@/components/shared/Navbar";
import { AdminProvider } from "@/context/AdminContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "ISTE — Indian Society for Technical Education",
  description: "Empowering students through innovation, collaboration, and technical excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400..800;1,400..800&family=Space+Grotesk:wght@400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#04060f] text-[#d0eee8] selection:bg-amber/30">
        <AdminProvider>
          <Navbar />
          <main className="flex-grow relative">
            {children}
          </main>
        </AdminProvider>
      </body>
    </html>
  );
}
