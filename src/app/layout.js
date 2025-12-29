import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // 1. Footer Import kiya

export const metadata = {
  title: "SarkariRaftaar - India & MP Govt Jobs",
  description: "Fastest updates for Sarkari Naukri in India and Madhya Pradesh.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900" suppressHydrationWarning>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer /> {/* 2. Footer yahan lagaya (main ke bahar) */}
      </body>
    </html>
  );
}