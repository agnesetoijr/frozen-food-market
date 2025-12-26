'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
    const { cart, totalPrice, clearCart } = useCart();
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: '',
        address: '',
        phone: '',
        shipping: 'JNE',
        payment: 'BCA',
    });

    if (cart.length === 0) {
        if (typeof window !== 'undefined') router.push('/cart');
        return null;
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const generateWhatsAppLink = () => {
        const phone = '6281373600123';
        const productsList = cart
            .map((item) => `- ${item.name} (${item.variantName}) x${item.quantity}`)
            .join('\n');

        const message = `Halo, saya ingin memesan:
Produk:
${productsList}

Jumlah: ${cart.reduce((acc, item) => acc + item.quantity, 0)} items
Pengiriman: ${formData.shipping}
Pembayaran: ${formData.payment}

Data Pembeli:
Nama: ${formData.name}
Alamat: ${formData.address}
No. HP: ${formData.phone}

Total: Rp ${totalPrice.toLocaleString('id-ID')}

Mohon diproses ya, terima kasih!`;

        return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    };

    const handleOrder = (e: React.FormEvent) => {
        e.preventDefault();
        const link = generateWhatsAppLink();
        window.open(link, '_blank');
        clearCart();
        // Optional: redirect to a "Thank You" page, but clearing cart and opening WA is standard for this flow
        router.push('/');
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Checkout</h1>

            <form onSubmit={handleOrder} className="space-y-8 bg-white p-8 rounded-xl shadow-md">

                {/* Contact Info */}
                <div>
                    <h2 className="text-xl font-semibold mb-4 text-gray-900">Informasi Pengiriman</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                            <input
                                required
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Nomor WhatsApp</label>
                            <input
                                required
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Alamat Lengkap</label>
                            <textarea
                                required
                                name="address"
                                rows={3}
                                value={formData.address}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500"
                            />
                        </div>
                    </div>
                </div>

                {/* Shipping Method */}
                <div>
                    <h2 className="text-xl font-semibold mb-4 text-gray-900">Metode Pengiriman</h2>
                    <div className="grid grid-cols-2 gap-4">
                        {['JNE', 'J&T', 'SiCepat', 'Ambil Sendiri'].map((method) => (
                            <label key={method} className={`border rounded-lg p-4 cursor-pointer flex items-center justify-center transition-all ${formData.shipping === method ? 'border-amber-600 bg-amber-50 ring-1 ring-amber-600' : 'hover:border-gray-400'}`}>
                                <input
                                    type="radio"
                                    name="shipping"
                                    value={method}
                                    checked={formData.shipping === method}
                                    onChange={handleChange}
                                    className="sr-only"
                                />
                                <span className="font-medium text-gray-900">{method}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Payment Method */}
                <div>
                    <h2 className="text-xl font-semibold mb-4 text-gray-900">Metode Pembayaran</h2>
                    <div className="space-y-3">
                        <label className={`block border rounded-lg p-4 cursor-pointer transition-all ${formData.payment === 'BCA' ? 'border-amber-600 bg-amber-50 ring-1 ring-amber-600' : 'hover:border-gray-400'}`}>
                            <div className="flex items-center">
                                <input
                                    type="radio"
                                    name="payment"
                                    value="BCA"
                                    checked={formData.payment === 'BCA'}
                                    onChange={handleChange}
                                    className="h-4 w-4 text-amber-600 border-gray-300 focus:ring-amber-500"
                                />
                                <div className="ml-3">
                                    <span className="block text-sm font-medium text-gray-900">Transfer BCA</span>
                                    <span className="block text-sm text-gray-500">No. Rek: 1234567890 a.n Frozen Food Hut</span>
                                </div>
                            </div>
                        </label>

                        <label className={`block border rounded-lg p-4 cursor-pointer transition-all ${formData.payment === 'BRI' ? 'border-amber-600 bg-amber-50 ring-1 ring-amber-600' : 'hover:border-gray-400'}`}>
                            <div className="flex items-center">
                                <input
                                    type="radio"
                                    name="payment"
                                    value="BRI"
                                    checked={formData.payment === 'BRI'}
                                    onChange={handleChange}
                                    className="h-4 w-4 text-amber-600 border-gray-300 focus:ring-amber-500"
                                />
                                <div className="ml-3">
                                    <span className="block text-sm font-medium text-gray-900">Transfer BRI</span>
                                    <span className="block text-sm text-gray-500">No. Rek: 0987654321 a.n Frozen Food Hut</span>
                                </div>
                            </div>
                        </label>

                        <label className={`block border rounded-lg p-4 cursor-pointer transition-all ${formData.payment === 'COD' ? 'border-amber-600 bg-amber-50 ring-1 ring-amber-600' : 'hover:border-gray-400'}`}>
                            <div className="flex items-center">
                                <input
                                    type="radio"
                                    name="payment"
                                    value="COD"
                                    checked={formData.payment === 'COD'}
                                    onChange={handleChange}
                                    className="h-4 w-4 text-amber-600 border-gray-300 focus:ring-amber-500"
                                />
                                <div className="ml-3">
                                    <span className="block text-sm font-medium text-gray-900">COD (Cash on Delivery)</span>
                                    <span className="block text-sm text-gray-500">Bayar di tempat saat barang sampai</span>
                                </div>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Summary */}
                <div className="border-t pt-6">
                    <div className="flex justify-between items-center text-xl font-bold text-gray-900 mb-6">
                        <span>Total Pembayaran</span>
                        <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-green-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-700 shadow-lg transition-transform transform hover:scale-[1.02] flex items-center justify-center"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Pesan Sekarang via WhatsApp
                    </button>
                    <p className="text-xs text-gray-500 text-center mt-4">
                        Anda akan diarahkan ke WhatsApp untuk mengirim detail pesanan.
                    </p>
                </div>

            </form>
        </div>
    );
}
