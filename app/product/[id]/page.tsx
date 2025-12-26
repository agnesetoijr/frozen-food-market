'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { useProducts } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
import { Variant } from '../../types';

export default function ProductDetail() {
    const { id } = useParams();
    const { products } = useProducts();
    const { addToCart } = useCart();
    const product = products.find((p) => p.id === id);

    const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [isAdded, setIsAdded] = useState(false);

    useEffect(() => {
        if (product && !selectedVariant) {
            setSelectedVariant(product.variants[0]);
        }
    }, [product, selectedVariant]);

    if (!product) {
        return <div className="text-center py-20 text-xl">Produk tidak ditemukan</div>;
    }

    // Handle case where variant isn't set yet (loading)
    if (!selectedVariant && product.variants.length > 0) {
        return null;
    }

    const handleAddToCart = () => {
        if (!selectedVariant) return;

        addToCart({
            productId: product.id,
            variantName: selectedVariant.name,
            name: product.name,
            price: selectedVariant.price,
            quantity: quantity,
            image: product.image,
        });
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="md:flex">
                    {/* Image Section */}
                    <div className="md:w-1/2 relative h-96 md:h-auto">
                        <div className="absolute inset-0 bg-gray-200">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className="md:w-1/2 p-8 md:p-12">
                        <div className="uppercase tracking-wide text-sm text-amber-600 font-bold mb-2">
                            {product.category}
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            {product.name}
                        </h1>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            {product.description}
                        </p>

                        {/* Variant Selector */}
                        {selectedVariant && (
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Pilih Varian
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {product.variants.map((v) => (
                                        <button
                                            key={v.name}
                                            onClick={() => setSelectedVariant(v)}
                                            className={`border rounded-lg px-4 py-3 flex justify-between items-center transition-all duration-200 text-left
                        ${selectedVariant.name === v.name
                                                    ? 'border-amber-600 bg-amber-50 ring-1 ring-amber-600'
                                                    : 'border-gray-200 hover:border-amber-400'
                                                }`}
                                        >
                                            <span className="font-medium text-gray-900">{v.name}</span>
                                            <span className="text-amber-600 font-bold">
                                                Rp {v.price.toLocaleString('id-ID')}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity and Add to Cart */}
                        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
                            <div className="flex items-center border border-gray-300 rounded-lg">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-l-lg"
                                >
                                    -
                                </button>
                                <span className="px-4 py-2 font-bold text-gray-900">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-r-lg"
                                >
                                    +
                                </button>
                            </div>
                            <button
                                onClick={handleAddToCart}
                                disabled={isAdded}
                                className={`flex-1 w-full py-3 px-8 rounded-lg font-bold text-lg shadow-md transition-transform transform active:scale-95 
                  ${isAdded
                                        ? 'bg-green-600 text-white cursor-default'
                                        : 'bg-gray-900 text-white hover:bg-gray-800'}`}
                            >
                                {isAdded ? 'Berhasil Ditambahkan!' : 'Tambah ke Keranjang'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
