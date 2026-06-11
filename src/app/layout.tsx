import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'ZyntricStudio - Your Digital Presence, Fully Built',
  description: 'ZyntricStudio is a creative digital agency offering web design, resume building, content scripting, and Instagram setup services for freelancers and small businesses.',
  keywords: ["web design, resume building, content scripting, Instagram setup, digital agency, creative studio, online presence, freelance support, small business marketing"],
  openGraph: {
    "title": "ZyntricStudio - Your Digital Presence, Fully Built",
    "description": "ZyntricStudio is a creative digital agency offering web design, resume building, content scripting, and Instagram setup services for freelancers and small businesses.",
    "url": "https://www.zyntricstudio.com",
    "siteName": "ZyntricStudio",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/closeup-computer-desktop-workspace_53876-30381.jpg",
        "alt": "ZyntricStudio Digital Presence"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "ZyntricStudio - Your Digital Presence, Fully Built",
    "description": "ZyntricStudio is a creative digital agency offering web design, resume building, content scripting, and Instagram setup services for freelancers and small businesses.",
    "images": [
      "http://img.b2bpic.net/free-photo/closeup-computer-desktop-workspace_53876-30381.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
