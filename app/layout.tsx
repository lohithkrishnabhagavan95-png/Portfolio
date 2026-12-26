import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const description = "Portfolio of Lohith Krishna Bhagavan, a software engineer and UI/UX designer building websites, learning platforms and ordering systems.";

export const metadata: Metadata = {
  title: "Lohith Krishna Bhagavan | Software Engineer and UI/UX Designer",
  description,
  icons: "/favicon.svg",
  openGraph: { title: "Lohith Krishna Bhagavan", description, images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};

// Runs before paint so a saved theme does not flash.
const restoreTheme = `try{const t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
