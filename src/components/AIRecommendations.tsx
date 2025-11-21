'use client';

import Link from 'next/link';
import Image from 'next/image';

// Mock AI recommendations
const recommendations = [
    {
        _id: 'rec1',
        name: 'Velvet Evening Gown',
        image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
        price: 450,
    },
    {
        _id: 'rec2',
        name: 'Silk Scarf',
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
        price: 120,
    },
    {
        _id: 'rec3',
        name: 'Gold Plated Earrings',
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
        price: 85,
    },
    {
        _id: 'rec4',
        name: 'Leather Handbag',
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80', // Duplicate image for mock
        price: 320,
    },
];

export default function AIRecommendations() {
    return (
        <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-serif font-bold text-gray-900">Recommended for You</h2>
                <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded">AI Powered</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {recommendations.map((item) => (
                    <div key={item._id} className="group">
                        <div className="relative aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200 xl:aspect-h-8 xl:aspect-w-7">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity"
                            />
                        </div>
                        <h3 className="mt-4 text-sm text-gray-700">
                            <Link href={`/product/${item._id}`}>
                                <span aria-hidden="true" className="absolute inset-0" />
                                {item.name}
                            </Link>
                        </h3>
                        <p className="mt-1 text-sm font-medium text-gray-900">${item.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
