import Link from 'next/link';
import Image from 'next/image';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const lowestPrice = Math.min(...product.variants.map((v) => v.price));

    const borderColor = {
        'amber-900': 'border-amber-900',
        'orange-500': 'border-orange-500',
        'green-600': 'border-green-600',
        'red-600': 'border-red-600',
        'gray-900': 'border-gray-900',
    } as Record<string, string>;

    const borderClass = borderColor[product.themeColor] || 'border-gray-200';

    return (
        <div className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border-t-4 ${borderClass}`}>
            <div className="relative h-48 w-full">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                />
            </div>
            <div className="p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    {product.category}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">
                    {product.name}
                </h3>
                <p className="text-amber-600 font-bold text-lg mb-4">
                    Mulai Rp {lowestPrice.toLocaleString('id-ID')}
                </p>
                <Link
                    href={`/product/${product.id}`}
                    className="block w-full text-center bg-gray-900 text-white py-2 px-4 rounded-md hover:bg-gray-800 transition-colors duration-200"
                >
                    Lihat Detail
                </Link>
            </div>
        </div>
    );
}
