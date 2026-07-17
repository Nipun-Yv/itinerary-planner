import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MapProvider } from "@/contexts/MapContext";
import { HotelProvider } from "@/contexts/HotelContext";
import { StreamingContextProvider } from "@/contexts/StreamingContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TripPlanner",
    template: "%s | TripPlanner",
  },
  description: "Plan thoughtful itineraries, discover activities, and find stays for your next trip.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full w-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full w-full antialiased`}
      >
        <MapProvider>
          <HotelProvider>
            <StreamingContextProvider>
              {children}
            </StreamingContextProvider>
          </HotelProvider>
        </MapProvider>
      </body>
    </html>
  );
}
