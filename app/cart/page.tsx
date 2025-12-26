'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../context/CartContext';

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

    if (cart.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Keranjang Belanja Kosong</h2>
                <p className="text-gray-500 mb-8">Wah, keranjangmu masih kosong nih. Yuk belanja dulu!</p>
                <Link
                    href="/catalog"
                    className="inline-block bg-amber-600 text-white px-8 py-3 rounded-full font-bold hover:bg-amber-700 transition-colors"
                >
                    Mulai Belanja
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Keranjang Belanja</h1>

            <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
                <div className="lg:col-span-8">
                    <ul className="border-t border-gray-200 divide-y divide-gray-200">
                        {cart.map((item) => (
                            <li key={`${item.productId}-${item.variantName}`} className="flex py-6">
                                <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden relative">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div className="ml-4 flex-1 flex flex-col">
                                    <div>
                                        <div className="flex justify-between text-base font-medium text-gray-900">
                                            <h3>
                                                <Link href={`/product/${item.productId}`}>{item.name}</Link>
                                            </h3>
                                            <p className="ml-4">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</p>
                                        </div>
                                        <p className="mt-1 text-sm text-gray-500">Varian: {item.variantName}</p>
                                    </div>
                                    <div className="flex-1 flex items-end justify-between text-sm">
                                        <div className="flex items-center border border-gray-300 rounded">
                                            <button
                                                onClick={() => updateQuantity(item.productId, item.variantName, item.quantity - 1)}
                                                className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                                            >
                                                -
                                            </button>
                                            <span className="px-2 font-semibold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.productId, item.variantName, item.quantity + 1)}
                                                className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => removeFromCart(item.productId, item.variantName)}
                                            className="font-medium text-red-600 hover:text-red-500"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="lg:col-span-4 mt-16 lg:mt-0">
                    <div className="bg-gray-50 rounded-lg px-4 py-6 sm:p-6 lg:p-8">
                        <h2 className="text-lg font-medium text-gray-900">Ringkasan Pesanan</h2>
                        <div className="mt-6 space-y-4">
                            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                <div className="text-base font-medium text-gray-900">Total Harga</div>
                                <div className="text-lg font-bold text-gray-900">Rp {totalPrice.toLocaleString('id-ID')}</div>
                            </div>
                        </div>
                        <div className="mt-6">
                            <Link
                                href="/checkout"
                                className="w-full bg-gray-900 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-gray-800 flex justify-center"
                            >
                                Lanjut ke Pembayaran
                            </Link>
                        </div>
                        <div className="mt-6 flex justify-center text-sm text-center text-gray-500">
                            <p>
                                atau{' '}
                                <Link href="/catalog" className="text-amber-600 font-medium hover:text-amber-500">
                                    Lanjut Belanja<span aria-hidden="true"> &rarr;</span>
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
