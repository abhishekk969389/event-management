
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./src/ui/header";
import Footer from "./src/ui/footer";
import PageTransition from "./src/ui/page-transition";
import SmoothScroll from "./src/ui/scroll-enhancer";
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
    <body className="min-h-screen flex flex-col bg-white">
      <SmoothScroll>
  <Header />
  <PageTransition>{children}</PageTransition>
  <Footer />
  </SmoothScroll>
</body>
    </html>
  );
}
