
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./src/components/header";
import Footer from "./src/components/footer";
import PageTransition from "./src/components/page-transition";
import SmoothScroll from "./src/components/scroll-enhancer";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
    <body className="min-h-screen flex flex-col">
      <SmoothScroll>
  <Header />
  <PageTransition>{children}</PageTransition>
  <Footer />
  </SmoothScroll>
</body>
    </html>
  );
}
