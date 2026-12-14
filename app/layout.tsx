import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

const title = "Amogh Shukla — AI & Backend Engineer";
const description =
  "Amogh Shukla builds Python APIs and applied AI tools in Pune. Try a churn prediction, explore shipment approvals, or download a GenAI or backend resume.";
export const metadata: Metadata = {
  metadataBase: new URL("https://amoghshukla.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/knot.webp"] },
  twitter: { card: "summary", title, description, images: ["/knot.webp"] },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Set the palette before first paint, even on direct resume links. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
          let theme;
          try { theme = localStorage.getItem("portfolio-theme"); } catch {}
          document.documentElement.dataset.theme = theme === "light" || theme === "dark"
            ? theme : matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
        })()`,
          }}
        />
      </head>
      <body className={GeistSans.className}>{children}</body>
    </html>
  );
}
