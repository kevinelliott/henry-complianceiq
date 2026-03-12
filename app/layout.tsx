import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ComplianceIQ — Workplace Compliance Self-Audit",
  description: "Know your compliance risks before regulators do. Self-audit your workplace, get a compliance score, and generate the policies and documents you need — in minutes, not months.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
