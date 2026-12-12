import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Trong Vo - Software Engineer",
  description:
    "Portfolio of Trong Vo, a Software Engineering student and Software Engineer passionate about building reliable web applications and solving meaningful engineering challenges.",
  openGraph: {
    title: "Trong Vo - Software Engineer",
    description:
      "Portfolio of Trong Vo, a Software Engineering student and Software Engineer passionate about building reliable web applications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trong Vo - Software Engineer",
    description:
      "Portfolio of Trong Vo, a Software Engineering student and Software Engineer passionate about building reliable web applications.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body
        suppressHydrationWarning
        className="bg-background text-body font-sans antialiased selection:bg-primary selection:text-on-primary"
      >
        {children}
      </body>
    </html>
  );
}
