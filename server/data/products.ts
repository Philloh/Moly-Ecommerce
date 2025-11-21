const productImages = [
    {
        id: '1',
        url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s elegant black dress with gold details',
    },
    {
        id: '2',
        url: 'https://images.unsplash.com/photo-1595777707802-f3dd265e63c9?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1595777707802-f3dd265e63c9?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s casual white cotton dress',
    },
    {
        id: '3',
        url: 'https://images.unsplash.com/photo-1614613535308-eb5fbd8f2c81?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1614613535308-eb5fbd8f2c81?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s pink summer dress',
    },
    {
        id: '4',
        url: 'https://images.unsplash.com/photo-1595607774223-ef86624120d2?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1595607774223-ef86624120d2?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s formal evening gown',
    },
    {
        id: '5',
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s trendy street style outfit',
    },
    {
        id: '6',
        url: 'https://images.unsplash.com/photo-1595591437281-260bbb06d6a6?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1595591437281-260bbb06d6a6?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s luxury designer dress',
    },
    {
        id: '7',
        url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s chic professional attire',
    },
    {
        id: '8',
        url: 'https://images.unsplash.com/photo-1571746282653-1f7d6ce381b1?auto=format&fit=crop&w=800&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1571746282653-1f7d6ce381b1?auto=format&fit=crop&w=300&q=60',
        alt: 'Women\'s bohemian style dress',
    },
];

const products = Array.from({ length: 100 }, (_, i) => ({
    name: `Luxury Item ${i + 1}`,
    images: [
        productImages[i % productImages.length],
        productImages[(i + 1) % productImages.length],
        productImages[(i + 2) % productImages.length],
    ],
    description: 'Experience the finest quality with our exclusive collection. Crafted with precision and elegance.',
    brand: 'Moly Exclusive',
    category: i % 2 === 0 ? 'Dresses' : 'Accessories',
    price: Math.floor(Math.random() * 500) + 50,
    countInStock: Math.floor(Math.random() * 20),
    rating: (Math.random() * 2 + 3).toFixed(1),
    numReviews: Math.floor(Math.random() * 50),
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Gold', 'Pink', 'White', 'Black'],
}));

export default products;
