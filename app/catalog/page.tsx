'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';

function CatalogContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { products } = useProducts();

    const initialCategory = searchParams.get('category') || 'Semua';
    const [activeCategory, setActiveCategory] = useState(initialCategory);
    const [searchQuery, setSearchQuery] = useState('');

    const categories = ['Semua', ...Array.from(new Set(products.map((p) => p.category)))];

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesCategory = activeCategory === 'Semua' || product.category === activeCategory;
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery, products]);

    const handleCategoryChange = (cat: string) => {
        setActiveCategory(cat);
        // Update URL without refresh
        const params = new URLSearchParams(searchParams.toString());
        if (cat === 'Semua') {
            params.delete('category');
        } else {
            params.set('category', cat);
        }
        router.replace(`/catalog?${params.toString()}`, { scroll: false });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Katalog Produk</h1>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0">
                <div className="w-full md:w-1/3">
                    <input
                        type="text"
                        placeholder="Cari produk..."
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Category Tabs */}
            <div className="flex overflow-x-auto space-x-2 mb-8 pb-2">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => handleCategoryChange(cat)}
                        className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 
              ${activeCategory === cat
                                ? 'bg-amber-600 text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">Tidak ada produk yang ditemukan.</p>
                </div>
            )}
        </div>
    );
}

export default function Catalog() {
    return (
        <Suspense fallback={<div className="min-h-screen flex justify-center items-center">Loading Katalog...</div>}>
            <CatalogContent />
        </Suspense>
    );
}
