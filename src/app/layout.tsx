import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Easy Store Metrics",
  description: "Store metrics from order history",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
