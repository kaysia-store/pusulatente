import type { Metadata } from "next";
import { Recursive, Schibsted_Grotesk, Spline_Sans_Mono } from "next/font/google";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Yönetim",
  robots: { index: false, follow: false },
};

const title = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-admin-title",
  display: "swap",
});

const body = Recursive({
  subsets: ["latin", "latin-ext"],
  variable: "--font-admin-body",
  display: "swap",
});

const mono = Spline_Sans_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-admin-mono",
  display: "swap",
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${title.variable} ${body.variable} ${mono.variable}`}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=block"
      />
      {children}
    </div>
  );
}
