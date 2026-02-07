import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Or standard font
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { cn } from "@/lib/utils";

const fontHeading = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

const fontBody = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "UniConnect | Campus Event Discovery",
  description: "Connecting students with every event on campus.",
};

import { EventsProvider } from "@/context/events-context";
import { AuthProvider } from "@/context/auth-context";
import { ThemeProvider } from "@/context/theme-context";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontHeading.variable,
          fontBody.variable
        )}
      >
        <ThemeProvider>
          <AuthProvider>
            <EventsProvider>
              <Navbar />
              <main className="min-h-[calc(100vh-4rem)] bg-nebula relative isolation-auto">
                {children}
              </main>
            </EventsProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
