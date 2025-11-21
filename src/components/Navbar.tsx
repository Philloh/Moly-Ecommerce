'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import DarkModeToggle from './DarkModeToggle';
import { useDarkMode } from '@/context/DarkModeContext';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { isDark } = useDarkMode();
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${
                isScrolled 
                    ? `${isDark ? 'bg-gray-900/90' : 'bg-white/90'} backdrop-blur-md shadow-sm py-4` 
                    : `${isDark ? 'bg-gray-900' : 'bg-transparent'} py-6`
            }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <Link 
                    href="/" 
                    className={`text-2xl font-serif font-bold tracking-widest ${
                        isScrolled ? (isDark ? 'text-white' : 'text-black') : 'text-white'
                    }`}
                >
                    MOLY
                </Link>

                {/* Desktop Menu */}
                <div className={`hidden md:flex space-x-8 ${
                    isScrolled ? (isDark ? 'text-gray-300' : 'text-black') : 'text-white'
                }`}>
                    <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
                    <Link href="/new-arrivals" className="hover:text-primary transition-colors">New Arrivals</Link>
                    <Link href="/collections" className="hover:text-primary transition-colors">Collections</Link>
                    <Link href="/about" className="hover:text-primary transition-colors">About</Link>
                </div>

                {/* Icons */}
                <div className={`hidden md:flex items-center space-x-6 ${
                    isScrolled ? (isDark ? 'text-gray-300' : 'text-black') : 'text-white'
                }`}>
                    <button 
                        onClick={() => router.push('/search')}
                        className="hover:text-primary transition-colors cursor-pointer"
                        aria-label="Search"
                    >
                        Search
                    </button>
                    <Link 
                        href="/login" 
                        className="hover:text-primary transition-colors"
                        aria-label="Account"
                    >
                        Account
                    </Link>
                    <Link 
                        href="/cart" 
                        className="relative hover:text-primary transition-colors"
                        aria-label="Shopping cart"
                    >
                        Cart
                        <span 
                            className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-4 h-4 flex items-center justify-center"
                            aria-live="polite"
                        >
                            0
                        </span>
                    </Link>
                    <DarkModeToggle />
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center space-x-4">
                    <DarkModeToggle />
                    <button
                        className={`${isScrolled ? (isDark ? 'text-gray-300' : 'text-black') : 'text-white'}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? 'Close' : 'Menu'}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`absolute top-full left-0 w-full ${
                            isDark ? 'bg-gray-800' : 'bg-white'
                        } shadow-lg md:hidden`}
                    >
                        <div className={`flex flex-col p-4 space-y-4 ${
                            isDark ? 'text-gray-300' : 'text-black'
                        }`}>
                            <button 
                                onClick={() => {
                                    router.push('/search');
                                    setIsMobileMenuOpen(false);
                                }}
                                className="hover:text-primary text-left"
                            >
                                Search
                            </button>
                            <Link href="/shop" className="hover:text-primary">Shop</Link>
                            <Link href="/new-arrivals" className="hover:text-primary">New Arrivals</Link>
                            <Link href="/collections" className="hover:text-primary">Collections</Link>
                            <Link href="/about" className="hover:text-primary">About</Link>
                            <div className={`flex space-x-4 pt-4 ${
                                isDark ? 'border-gray-700' : 'border-gray-200'
                            } border-t`}>
                                <Link href="/login" className="flex items-center space-x-2 hover:text-primary">
                                    <span>Account</span>
                                </Link>
                                <Link href="/cart" className="flex items-center space-x-2 hover:text-primary">
                                    <span>Cart (0)</span>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
