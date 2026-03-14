import React from 'react';
import { Link } from 'react-router-dom';

export interface Product {
  id: string | number;
  title: string;
  image: string;
  price: string;
  category?: string;
}

interface ProductGrid5Props {
  title: string;
  featuredProduct: Product;
  smallProducts: Product[];
}

export default function ProductGrid5({ title, featuredProduct, smallProducts }: ProductGrid5Props) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6 border-b border-zinc-200 pb-3">
        <h2 className="text-2xl font-serif font-bold text-zinc-900 uppercase tracking-tight border-l-4 border-amber-500 pl-3">
          {title}
        </h2>
        <Link to="#" className="text-sm font-medium text-amber-600 hover:text-amber-700 uppercase tracking-wider">
          Xem tất cả
        </Link>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Large featured item (Left) */}
        <div className="lg:col-span-6 xl:col-span-7 group cursor-pointer">
          <Link to={`/product/${featuredProduct.id}`} className="block relative overflow-hidden rounded-sm aspect-[4/3] lg:aspect-auto lg:h-full bg-zinc-100">
            <img 
              src={featuredProduct.image} 
              alt={featuredProduct.title} 
              className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full">
              {featuredProduct.category && (
                <span className="inline-block px-3 py-1 bg-amber-500 text-zinc-950 text-xs font-bold uppercase tracking-wider mb-3">
                  {featuredProduct.category}
                </span>
              )}
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white leading-tight mb-2 group-hover:text-amber-400 transition-colors">
                {featuredProduct.title}
              </h3>
              <p className="text-xl font-medium text-amber-400">{featuredProduct.price}</p>
            </div>
          </Link>
        </div>

        {/* 4 smaller items (Right) */}
        <div className="lg:col-span-6 xl:col-span-5 grid grid-cols-2 gap-4 sm:gap-6">
          {smallProducts.slice(0, 4).map((item) => (
            <Link to={`/product/${item.id}`} key={item.id} className="group flex flex-col h-full bg-white border border-zinc-100 hover:shadow-lg transition-shadow p-3 rounded-sm">
              <div className="relative overflow-hidden rounded-sm aspect-[4/3] mb-4 bg-zinc-50">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-sm sm:text-base font-medium text-zinc-900 leading-snug group-hover:text-amber-600 transition-colors line-clamp-2 mb-2">
                {item.title}
              </h4>
              <p className="text-sm font-bold text-zinc-900 mt-auto">{item.price}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
