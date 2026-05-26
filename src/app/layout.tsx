import type { Metadata } from "next";
import { Baloo_Da_2, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import { SettingsProvider } from "@/context/SettingsContext";
import Header from "@/components/Header";

const baloo = Baloo_Da_2({
  subsets: ["bengali"],
  weight: ["400", "600", "700"],
  variable: "--font-baloo",
  display: "swap",
});

const noto = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["400", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "তিথিকা — অসমীয়া পঞ্জিকা ও কেলেণ্ডাৰ",
  description: "আমাৰ ভাষা, আমাৰ কাল। সৰল আৰু নিখুঁত অসমীয়া ডিজিটেল পঞ্জিকা।",
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="as"
      className={`${baloo.variable} ${noto.variable} h-full antialiased font-sans`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-parchment text-ink">
        <SettingsProvider>
          <Header />
          <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </main>
          <footer className="border-t border-terracotta/10 bg-parchment/80 py-6 text-center text-xs text-ink/60">
            <p className="font-semibold text-terracotta">
              তিথিকা — অসমীয়া পঞ্জিকা
            </p>
            <p className="mt-1">
              © {new Date().getFullYear()} Tithika. All Rights Reserved. আমাৰ ভাষা, আমাৰ কাল।
            </p>
          </footer>
        </SettingsProvider>
      </body>
    </html>
  );
}
