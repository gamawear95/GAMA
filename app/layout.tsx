import MainHeader from "@/components/MainHeader";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import Link from "next/link";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const rubik = Rubik({
  subsets: ["latin", "hebrew"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  title: "חנות נעליים אונליין",
  description: "חנות נעליים אונליין עם מבחר רחב של נעליים איכותיות",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir="rtl" lang="he" className={rubik.variable}>
      <body className="font-sans">
        <CartProvider>
          <Link
            href="/"
            className="flex h-12 items-center justify-center bg-black text-white font-semibold tracking-wide text-sm w-full"
          >
            Shoes Online
          </Link>
          <MainHeader />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

