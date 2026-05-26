import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Web3Provider } from "@/context/Web3Context";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Decentralized Dataset Rating",
  description: "A DApp for dataset certification and rating using blockchain technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white min-h-screen selection:bg-fuchsia-500/30 selection:text-fuchsia-200 antialiased`}>
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-black to-black -z-10" />
        <Web3Provider>
          {children}
          <Toaster 
            position="bottom-right" 
            toastOptions={{
              style: {
                background: 'rgba(20, 20, 20, 0.8)',
                backdropFilter: 'blur(16px)',
                color: '#fff',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }
            }} 
          />
        </Web3Provider>
      </body>
    </html>
  );
}
