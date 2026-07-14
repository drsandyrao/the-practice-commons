import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "The Practice Commons | Stories for learning social work",
  description: "A community-built collection of teaching stories for exploring social work in all the complexity of real life.",
  openGraph: {
    title: "The Practice Commons",
    description: "Stories for learning social work in all the complexity of real life.",
    type: "website",
    images: [{ url: `${basePath}/og.png`, width: 1200, height: 630, alt: "The Practice Commons, an illustrated community landscape" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Practice Commons",
    description: "Stories for learning social work in all the complexity of real life.",
    images: [`${basePath}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
