import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  // the true italic, used by the Approach page's quotations, so the browser
  // never has to fake a slant
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Mathilde Ekholm, UX Researcher & Product Designer",
  description:
    "UX researcher and product designer in Copenhagen. I explore how people interact with complex systems and turn research insights into intuitive digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The script below adds `dark` to this element before React hydrates, so
    // the DOM class list intentionally differs from what the server rendered.
    <html
      lang="en"
      className={`${inter.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
