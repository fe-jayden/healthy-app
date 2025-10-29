import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/common/ScrollToTop";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

const notoSansJP = Noto_Sans_JP({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-noto-sans-jp',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Healthy App",
  description: "Health Management App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} no-scrollbar`}>
        <div className="fixed top-0 left-0 w-full z-50">
          <Header />
        </div>
        <div className="pt-[64px]">
          {children}
          <Footer />
        </div>
        <ScrollToTop />
      </body>
    </html>
  );
}