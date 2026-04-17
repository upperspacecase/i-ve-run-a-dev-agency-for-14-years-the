import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "I've run a dev agency for 14 years. The coding was never the problem.",
  description:
    "Built for 3-15 person agencies who float payroll while one client sits on a 45-day invoice.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
