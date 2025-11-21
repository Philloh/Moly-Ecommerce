'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import ARViewer from '@/components/ARViewer';
import ImageGallery from '@/components/ImageGallery';
import AIRecommendations from '@/components/AIRecommendations';

export default function ProductPage() {
    const params = useParams();
    const { id } = params;

    // Mock product data
    const product = {
        _id: id,
        name: 'Luxury Silk Dress',
        price: 299,
        description: 'Crafted from the finest silk, this dress embodies elegance and sophistication. Perfect for evening galas or romantic dinners.',
        images: [
            'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
        ],
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Gold', 'Black', 'Red'],
        rating: 4.8,
        numReviews: 24,
        modelSrc: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb', // Demo model
    };

    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [showAR, setShowAR] = useState(false);

    // Map product images to gallery format
    const galleryImages = product.images.map((url, idx) => ({
        id: `${idx}`,
        url,
        thumbnail: url,
        alt: `${product.name} - View ${idx + 1}`,
    }));

    return (
        <div className="bg-white pt-24 pb-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Image Gallery & AR */}
                    <div className="space-y-4">
                        {showAR ? (
                            <div className="relative">
                                <ARViewer src={product.modelSrc} poster={product.images[0]} alt={product.name} />
                                <button
                                    onClick={() => setShowAR(false)}
                                    className="absolute top-4 right-4 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
                                >
                                    Close AR
                                </button>
                            </div>
                        ) : (
                            <>
                                <ImageGallery
                                    images={galleryImages}
                                    productName={product.name}
                                    onImageChange={() => setShowAR(false)}
                                />
                                <button
                                    onClick={() => setShowAR(true)}
                                    className="w-full mt-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg text-sm font-medium hover:bg-white transition-colors flex items-center justify-center gap-2"
                                >
                                    <span>View in 3D AR</span>
                                </button>
                            </>
                        )}
                    </div>

                    {/* Product Info */}
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-4">{product.name}</h1>
                        <div className="flex items-center mb-4">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i}>{i < Math.floor(product.rating) ? '★' : '☆'}</span>
                                ))}
                            </div>
                            <span className="text-gray-500 ml-2 text-sm">({product.numReviews} reviews)</span>
                        </div>
                        <p className="text-2xl font-medium text-gray-900 mb-6">${product.price}</p>
                        <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>

                        {/* Selectors */}
                        <div className="space-y-6 mb-8">
                            <div>
                                <h3 className="text-sm font-medium text-gray-900 mb-2">Color</h3>
                                <div className="flex space-x-3">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-primary ring-1 ring-primary' : 'border-gray-300'
                                                }`}
                                            style={{ backgroundColor: color.toLowerCase() }}
                                            title={color}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-900 mb-2">Size</h3>
                                <div className="flex space-x-3">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`px-4 py-2 border rounded-md text-sm font-medium transition-colors ${selectedSize === size
                                                ? 'border-primary bg-primary text-white'
                                                : 'border-gray-300 text-gray-900 hover:bg-gray-50'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex space-x-4 mb-8">
                            <button className="flex-1 bg-black text-white py-4 px-6 rounded-md font-medium hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2">
                                <span>Add to Cart</span>
                            </button>
                            <button className="p-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors text-gray-600">
                                Heart
                            </button>
                            <button className="p-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors text-gray-600">
                                Share
                            </button>
                        </div>

                        {/* Additional Info */}
                        <div className="border-t pt-6 space-y-4 text-sm text-gray-500">
                            <p>Free shipping on orders over $100</p>
                            <p>30-day return policy</p>
                        </div>
                    </div>
                </div>

                {/* AI Recommendations */}
                <AIRecommendations />
            </div>
        </div>
    );
}
