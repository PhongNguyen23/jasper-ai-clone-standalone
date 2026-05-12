import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jasper.ai"),
  title: "Put AI agents to work for marketing | Jasper",
  description:
    "Orchestrate intelligent agents to run end-to-end marketing workflows—delivering speed, control, and measurable impact.",
  openGraph: {
    title: "Put AI agents to work for marketing | Jasper",
    description:
      "Orchestrate intelligent agents to run end-to-end marketing workflows—delivering speed, control, and measurable impact.",
    type: "website",
    images: [
      {
        url: "/seo/og-home.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Put AI agents to work for marketing | Jasper",
    description:
      "Orchestrate intelligent agents to run end-to-end marketing workflows—delivering speed, control, and measurable impact.",
  },
  icons: {
    icon: "/seo/favicon.png",
    apple: "/seo/webclip.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
