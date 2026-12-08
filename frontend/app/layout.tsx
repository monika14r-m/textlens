import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proofline — Document analysis, made clearer",
  description: "Upload your project, inspect writing signals, compare text overlap, and improve clarity with Proofline.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
