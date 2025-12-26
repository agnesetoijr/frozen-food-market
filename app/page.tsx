'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useProducts } from './context/ProductContext';
import ProductCard from './components/ProductCard';

export default function Home() {
  const { products } = useProducts();

  // Highlight products: Take one from each main category for variety
  const highlights = [
    products.find(p => p.category === 'Paket Hemat'),
    products.find(p => p.category === 'Dimsum'),
    products.find(p => p.category === 'Bakso'),
    products.find(p => p.category === 'Ayam'),
  ].filter(Boolean) as typeof products;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Banner Section */}
      <div className="relative h-[500px] w-full bg-gray-900">
        <Image
          src="/images/banner.jpg"
          alt="Frozen Food Hut Banner"
          fill
          className="object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Frozen Food Hut
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-2xl drop-shadow-md">
            "Enjoy Pempek, Dimsum & others with Us"
          </p>
          <Link
            href="/catalog"
            className="bg-amber-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-amber-700 transition-transform transform hover:scale-105 shadow-lg"
          >
            Belanja Sekarang
          </Link>
        </div>
      </div>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Kategori Pilihan</h2>
            <p className="mt-4 text-xl text-gray-500">Temukan makanan favoritmu di sini</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Pempek', image: '/images/pempek.jpg', link: '/catalog?category=Paket Hemat' },
              { name: 'Dimsum', image: '/images/dimsum.jpg', link: '/catalog?category=Dimsum' },
              { name: 'Bakso', image: '/images/bakso.jpg', link: '/catalog?category=Bakso' },
              { name: 'Ayam', image: '/images/ayam.jpg', link: '/catalog?category=Ayam' },
            ].map((cat) => (
              <Link key={cat.name} href={cat.link} className="group relative h-40 rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center">
                  <h3 className="text-white text-2xl font-bold">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Produk Unggulan</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/catalog"
              className="inline-block border-2 border-amber-600 text-amber-600 font-bold py-3 px-8 rounded-full hover:bg-amber-600 hover:text-white transition-colors duration-300"
            >
              Lihat Semua Produk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
