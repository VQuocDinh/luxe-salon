import React from 'react';
import ProductGrid5, { Product } from '../components/ProductGrid5';

const dyeProducts: { featured: Product, items: Product[] } = {
  featured: {
    id: 1,
    title: "Thuốc Nhuộm Tóc Phủ Bạc L'Oréal Professionnel Majirel",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
    price: "350.000đ",
    category: "Thuốc Nhuộm"
  },
  items: [
    { id: 2, title: "Thuốc Nhuộm Wella Koleston Perfect ME+", image: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&w=400&q=80", price: "320.000đ" },
    { id: 3, title: "Thuốc Nhuộm Schwarzkopf Igora Royal", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=400&q=80", price: "280.000đ" },
    { id: 4, title: "Kem Nhuộm Dưỡng Tóc Garnier Nutrisse", image: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=400&q=80", price: "150.000đ" },
    { id: 5, title: "Thuốc Nhuộm Tóc Revlon Colorsilk", image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=400&q=80", price: "120.000đ" },
  ]
};

const permProducts: { featured: Product, items: Product[] } = {
  featured: {
    id: 6,
    title: "Thuốc Duỗi Tóc Shiseido Crystallizing Straight",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
    price: "850.000đ",
    category: "Uốn & Duỗi"
  },
  items: [
    { id: 7, title: "Thuốc Uốn Tóc Zotos Quantum Extra Body", image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=400&q=80", price: "250.000đ" },
    { id: 8, title: "Thuốc Uốn Tóc Tại Nhà Ogilvie Salon Styles", image: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=400&q=80", price: "280.000đ" },
    { id: 9, title: "Thuốc Duỗi Tóc Matrix Opti.Straight", image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=400&q=80", price: "650.000đ" },
    { id: 10, title: "Kem Duỗi Tóc L'Oréal X-Tenso Moisturist", image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=400&q=80", price: "550.000đ" },
  ]
};

const accProducts: { featured: Product, items: Product[] } = {
  featured: {
    id: 11,
    title: "Máy Sấy Tóc Chuyên Nghiệp Dyson Supersonic™",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80",
    price: "10.500.000đ",
    category: "Phụ Kiện"
  },
  items: [
    { id: 12, title: "Máy Kẹp Tóc BaBylissPRO Nano Titanium", image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=400&q=80", price: "3.500.000đ" },
    { id: 13, title: "Lược Chải Nhiệt Olivia Garden Ceramic + Ion", image: "https://images.unsplash.com/photo-1593651308464-06687e59d424?auto=format&fit=crop&w=400&q=80", price: "450.000đ" },
    { id: 14, title: "Bộ Cọ Nhuộm Tóc Framar Classic", image: "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&w=400&q=80", price: "300.000đ" },
    { id: 15, title: "Kéo Cắt Tóc Chuyên Nghiệp 6.0\"", image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=400&q=80", price: "1.800.000đ" },
  ]
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-50 pt-8 pb-16">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProductGrid5 
          title="Thuốc Nhuộm & Màu" 
          featuredProduct={dyeProducts.featured} 
          smallProducts={dyeProducts.items} 
        />
        
        <ProductGrid5 
          title="Uốn & Duỗi" 
          featuredProduct={permProducts.featured} 
          smallProducts={permProducts.items} 
        />

        <ProductGrid5 
          title="Phụ Kiện Salon" 
          featuredProduct={accProducts.featured} 
          smallProducts={accProducts.items} 
        />
      </main>
    </div>
  );
}
