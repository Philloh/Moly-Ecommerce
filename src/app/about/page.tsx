'use client';

import { useDarkMode } from '@/context/DarkModeContext';
import Link from 'next/link';
import { Heart, Sparkles, Users, Zap } from 'lucide-react';


const features = [
    {
        icon: Heart,
        title: 'Made with Love',
        description: 'Every piece is crafted with passion and attention to detail',
    },
    {
        icon: Sparkles,
        title: 'Premium Quality',
        description: 'We use only the finest materials and ethical manufacturing',
    },
    {
        icon: Users,
        title: 'Community Focused',
        description: 'Celebrating diversity and empowering customers worldwide',
    },
    {
        icon: Zap,
        title: 'Innovation First',
        description: 'Constantly evolving to bring you the latest trends',
    },
];

const team = [
    {
        name: 'Sofia Chen',
        role: 'Founder & Creative Director',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    },
    {
        name: 'Marcus Williams',
        role: 'Head of Design',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
    {
        name: 'Amira Patel',
        role: 'Sustainability Lead',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
    },
    {
        name: 'James Thompson',
        role: 'Customer Experience',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    },
];

export default function AboutPage() {
    const { isDark } = useDarkMode();

    return (
        <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
            {/* Hero Section */}
            <section className={`w-full h-96 relative flex items-center justify-center overflow-hidden pt-24 ${
                isDark ? 'bg-gray-800' : 'bg-gray-50'
            }`}>
                <div className="relative z-10 text-center px-4">
                    <h1 className={`text-5xl md:text-6xl font-serif font-bold mb-6 ${
                        isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                        About MOLY
                    </h1>
                    <p className={`text-xl max-w-3xl mx-auto font-light ${
                        isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                        We believe fashion is self-expression, confidence, and art. MOLY brings you timeless pieces
                        that make you feel amazing.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <div className="max-w-6xl mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    {/* Left - Text */}
                    <div>
                        <h2 className={`text-4xl font-serif font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            Our Story
                        </h2>
                        <p className={`text-lg leading-relaxed mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            Founded in 2018, MOLY started as a small dream in a tiny studio in downtown. 
                            Our founder Sofia Chen wanted to create a fashion brand that celebrated individuality 
                            and made premium fashion accessible to everyone.
                        </p>
                        <p className={`text-lg leading-relaxed mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            What started with just 5 pieces has grown into a global community of fashion enthusiasts. 
                            Today, we're proud to serve customers in over 50 countries, all while maintaining our 
                            commitment to quality, sustainability, and authentic design.
                        </p>
                        <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            Every collection tells a story. Every customer is part of our family.
                        </p>
                    </div>

                    {/* Right - Image */}
                    <div className="rounded-lg overflow-hidden shadow-lg h-96">
                        <img
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80"
                            alt="MOLY Studio"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div className={`py-20 px-4 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="max-w-6xl mx-auto">
                    <h2 className={`text-4xl font-serif font-bold mb-16 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Our Values
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, idx) => {
                            const Icon = feature.icon;
                            return (
                                <div
                                    key={idx}
                                    className={`p-8 rounded-lg text-center ${
                                        isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-blue-50'
                                    } transition-colors duration-300 shadow-lg hover:shadow-xl`}
                                >
                                    <div className="flex justify-center mb-4">
                                        <Icon className="w-12 h-12 text-gray-700" />
                                    </div>
                                    <h3 className={`text-xl font-serif font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                        {feature.title}
                                    </h3>
                                    <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="max-w-6xl mx-auto px-4 py-20">
                <h2 className={`text-4xl font-serif font-bold mb-16 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Meet Our Team
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, idx) => (
                        <div key={idx} className={`rounded-lg overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                            <div className="h-64 overflow-hidden">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className={`text-lg font-serif font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                    {member.name}
                                </h3>
                                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                                    {member.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>


            {/* Back to Shop */}
            <div className="max-w-7xl mx-auto px-4 py-8 text-center">
                <Link
                    href="/shop"
                    className={`inline-flex items-center space-x-2 font-semibold transition-colors duration-300 ${
                        isDark ? 'text-pink-400 hover:text-pink-300' : 'text-pink-600 hover:text-pink-700'
                    }`}
                >
                    <span>← Back to Shop</span>
                </Link>
            </div>
        </div>
    );
}
