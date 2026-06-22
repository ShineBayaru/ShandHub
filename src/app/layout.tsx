import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "ShandHub - Сайншанд хотын үйлчилгээний нэгдсэн хөтөч",
  description: "Сайншанд хотын бүх үйлчилгээний нэгдсэн хөтөч. Найдвартай, нээлттэй, хамтдаа.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mn"
      className={`${inter.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#020617] text-slate-100 selection:bg-[#FF4D00] selection:text-white">
        {children}
      </body>
    </html>
  );
}
