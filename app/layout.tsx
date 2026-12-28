import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wheelhand: repair desk software for bike shops",
  description:
    "Track every repair from drop-off to pickup, and text customers when their bike is ready. A demonstration project.",
  openGraph: {
    title: "Wheelhand: repair desk software for bike shops",
    description: "Track every repair from drop-off to pickup.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
