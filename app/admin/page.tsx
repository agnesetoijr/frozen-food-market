'use client';

import { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { Product, Variant } from '../types';

export default function AdminDashboard() {
    const { products, addProduct, deleteProduct } = useProducts();
    const [showForm, setShowForm] = useState(false);

    // Minimal Add Form State
    const [newProduct, setNewProduct] = useState<Partial<Product>>({
        name: '',
        description: '',
        category: 'Paket Hemat',
        image: '/images/pempek.jpg', // Default
        themeColor: 'gray-900',
        variants: [],
    });

    const [newVariant, setNewVariant] = useState<Variant>({ name: '', price: 0 });

    const handleAddVariant = () => {
        if (newVariant.name && newVariant.price > 0) {
            setNewProduct(prev => ({
                ...prev,
                variants: [...(prev.variants || []), newVariant]
            }));
            setNewVariant({ name: '', price: 0 });
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newProduct.name && newProduct.category && (newProduct.variants?.length || 0) > 0) {
            const productToAdd = {
                ...newProduct,
                id: Date.now().toString(),
            } as Product;

            addProduct(productToAdd);
            setShowForm(false);
            setNewProduct({
                name: '',
                description: '',
                category: 'Paket Hemat',
                image: '/images/pempek.jpg',
                themeColor: 'gray-900',
                variants: [],
            });
        } else {
            alert('Please fill in all fields and add at least one variant.');
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-gray-900 text-white px-4 py-2 rounded-md hover:bg-gray-800"
                >
                    {showForm ? 'Batal' : 'Tambah Produk'}
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
                    <h2 className="text-xl font-bold mb-4">Tambah Produk Baru</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Nama Produk</label>
                            <input
                                type="text"
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                value={newProduct.name}
                                onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Kategori</label>
                            <select
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                value={newProduct.category}
                                onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                            >
                                <option>Paket Hemat</option>
                                <option>Umak Cuko</option>
                                <option>Paket Komplit</option>
                                <option>Dimsum</option>
                                <option>Ayam</option>
                                <option>Bakso</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Deskripsi</label>
                            <textarea
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                value={newProduct.description}
                                onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                            />
                        </div>

                        {/* Variants */}
                        <div className="border-t pt-4">
                            <h3 className="text-sm font-medium text-gray-700 mb-2">Varian Harga</h3>
                            <div className="flex space-x-2 mb-2">
                                <input
                                    type="text"
                                    placeholder="Nama (e.g., 10 pcs)"
                                    className="border p-2 rounded w-1/2"
                                    value={newVariant.name}
                                    onChange={e => setNewVariant({ ...newVariant, name: e.target.value })}
                                />
                                <input
                                    type="number"
                                    placeholder="Harga"
                                    className="border p-2 rounded w-1/3"
                                    value={newVariant.price || ''}
                                    onChange={e => setNewVariant({ ...newVariant, price: parseInt(e.target.value) || 0 })}
                                />
                                <button type="button" onClick={handleAddVariant} className="bg-amber-600 text-white px-3 rounded">Add</button>
                            </div>
                            <ul className="list-disc pl-5">
                                {newProduct.variants?.map((v, idx) => (
                                    <li key={idx} className="text-sm text-gray-600">{v.name} - Rp {v.price}</li>
                                ))}
                            </ul>
                        </div>

                        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 font-bold">
                            Simpan Produk
                        </button>
                    </form>
                </div>
            )}

            {/* Product List */}
            <div className="overflow-x-auto bg-white rounded-lg shadow">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Variants</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {product.category}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {product.variants.length} Varian
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button onClick={() => deleteProduct(product.id)} className="text-red-600 hover:text-red-900 ml-4">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
