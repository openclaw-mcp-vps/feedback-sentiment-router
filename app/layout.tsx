import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FeedbackRouter — Route customer feedback by urgency and sentiment",
  description: "AI analyzes support emails and tickets, routes urgent negative feedback to senior support automatically. Built for SaaS companies with 100+ support tickets monthly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a7e249b4-83dd-423f-9de0-8f647e6584a8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
