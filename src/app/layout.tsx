import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UXTestingPanel from "@/components/UXTestingPanel";
import { CartProvider } from "@/context/CartContext";
import { DarkModeProvider } from "@/context/DarkModeContext";
import { ABTestProvider } from "@/context/ABTestContext";
import { ReferralProvider } from "@/context/ReferralContext";
import { AccessibilityProvider } from "@/context/AccessibilityContext";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

const montserrat = Montserrat({
    subsets: ["latin"],
    variable: "--font-montserrat",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Moly | Luxury Women's Fashion",
    description: "Discover the latest trends in women's fashion, beauty, and accessories.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${playfair.variable} ${montserrat.variable} antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors`}
            >
                <AccessibilityProvider>
                    <DarkModeProvider>
                        <CartProvider>
                            <ABTestProvider>
                                <ReferralProvider>
                                    <Navbar />
                                    {children}
                                    <Footer />
                                    <UXTestingPanel />
                                </ReferralProvider>
                            </ABTestProvider>
                        </CartProvider>
                    </DarkModeProvider>
                </AccessibilityProvider>
            </body>
        </html>
    );
}
