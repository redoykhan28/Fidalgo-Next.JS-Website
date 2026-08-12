import { Geist, Geist_Mono } from "next/font/google";
import { Jost, Cardo } from "next/font/google";
import "./globals.css";
import Header from "@/Components/Header/header";
import Footer from "@/Components/Footer/footer";
import { CartProvider } from "@/context/CartContext";
import SmoothScroll from "@/Components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const cardo = Cardo({
  variable: "--font-cardo",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Fidalgo — A Sweet Luxury Since 1957",
  description:
    "Fidalgo is a premium patisserie offering handcrafted cakes, pralines, and desserts. Order online with cash on delivery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${jost.variable} ${cardo.variable} antialiased`}
      >
        <SmoothScroll>
          <CartProvider>
            <Header />
            {children}
            <Footer />
          </CartProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
