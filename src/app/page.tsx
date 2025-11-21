import Image from "next/image";
import Link from "next/link";

export default function Home() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-between">
            {/* Hero Section */}
            <section className="w-full h-screen relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
                        alt="Luxury Fashion"
                        fill
                        className="object-cover brightness-75"
                        priority
                    />
                </div>
                <div className="relative z-10 text-center text-white px-4">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
                        Redefine Your Elegance
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto font-light">
                        Discover the exclusive collection of premium women's wear.
                    </p>
                    <Link
                        href="/shop"
                        className="inline-block bg-white text-black px-8 py-3 text-lg font-medium tracking-wide hover:bg-gray-100 transition-colors duration-300"
                    >
                        Shop Collection
                    </Link>
                </div>
            </section>
        </main>
    );
}
