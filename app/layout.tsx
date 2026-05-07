import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LinkedIn Post Scheduler – Schedule Posts at Optimal Times",
  description:
    "AI-powered LinkedIn post scheduler that finds the best posting times based on your audience and suggests content improvements."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="71269340-1dfb-4b78-a134-a83665a78906"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
