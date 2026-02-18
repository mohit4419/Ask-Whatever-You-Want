import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ask whatever you want | Anonymous Messaging",
  description: "Send and receive anonymous messages with your friends.",
  keywords: ["anonymous message", "ask whatever you want", "instagram bio", "secret message"],
  authors: [{ name: "Secretly Team" }],
  openGraph: {
    title: "Ask whatever you want | Anonymous Messaging",
    description: "Send and receive anonymous messages with your friends.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <main>{children}</main>
      </body>
    </html>
  );
}
