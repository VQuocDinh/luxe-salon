import { ShoppingCart, Star, ChevronRight, ShieldCheck, Truck, RotateCcw, Facebook, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductDetail() {
  return (
    <div className="min-h-screen bg-zinc-50 pt-8 pb-16">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex text-sm text-zinc-500 mb-8" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/" className="hover:text-zinc-900 transition-colors">Trang chủ</Link>
            </li>
            <li>
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1" />
                <Link to="/" className="hover:text-zinc-900 transition-colors">Thuốc Nhuộm</Link>
              </div>
            </li>
            <li aria-current="page">
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1" />
                <span className="text-zinc-900 font-medium truncate max-w-[200px] sm:max-w-none">
                  L'Oréal Professionnel Majirel
                </span>
              </div>
            </li>
          </ol>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Product Main Content */}
          <div className="lg:w-2/3 xl:w-3/4">
            <div className="bg-white p-6 sm:p-10 shadow-sm border border-zinc-100 rounded-sm mb-8 flex flex-col md:flex-row gap-10">
              {/* Product Image */}
              <div className="md:w-1/2">
                <div className="aspect-square rounded-sm overflow-hidden bg-zinc-100 mb-4 border border-zinc-200">
                  <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80" alt="L'Oréal Professionnel Majirel" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=200&q=80",
                    "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&w=200&q=80",
                    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=200&q=80",
                    "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=200&q=80"
                  ].map((src, i) => (
                    <div key={i} className={`aspect-square rounded-sm overflow-hidden border ${i === 0 ? 'border-amber-500' : 'border-zinc-200'} cursor-pointer hover:border-amber-500`}>
                      <img src={src} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div className="md:w-1/2 flex flex-col">
                <span className="text-amber-600 font-bold text-sm uppercase tracking-wider mb-2">L'Oréal Professionnel</span>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 leading-tight mb-4">
                  Thuốc Nhuộm Tóc Phủ Bạc L'Oréal Professionnel Majirel Chuyên Nghiệp
                </h1>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current text-zinc-300" />
                  </div>
                  <span className="text-sm text-zinc-500">128 Đánh giá</span>
                  <span className="text-sm text-zinc-500 border-l border-zinc-300 pl-4">Đã bán 1.2k</span>
                </div>

                <div className="text-3xl font-bold text-zinc-900 mb-6">350.000đ</div>

                <p className="text-zinc-600 mb-8 leading-relaxed">
                  Thuốc nhuộm tóc Majirel mang đến màu sắc phong phú, sâu sắc và rực rỡ với độ che phủ tóc bạc lên đến 100%. Công thức chứa Ionène G™ và Incell giúp bảo vệ và nuôi dưỡng sợi tóc từ sâu bên trong.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center text-sm text-zinc-700">
                    <ShieldCheck className="w-5 h-5 text-green-600 mr-3" />
                    <span>Cam kết chính hãng 100%</span>
                  </div>
                  <div className="flex items-center text-sm text-zinc-700">
                    <Truck className="w-5 h-5 text-blue-600 mr-3" />
                    <span>Giao hàng toàn quốc (Miễn phí cho đơn từ 500k)</span>
                  </div>
                  <div className="flex items-center text-sm text-zinc-700">
                    <RotateCcw className="w-5 h-5 text-amber-600 mr-3" />
                    <span>Đổi trả trong vòng 7 ngày nếu lỗi NSX</span>
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-zinc-100 flex gap-4">
                  <button className="flex-1 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold py-3.5 px-6 rounded-sm transition-colors flex items-center justify-center uppercase tracking-wider text-sm shadow-sm">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Thêm Vào Giỏ
                  </button>
                  <button className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-3.5 px-6 rounded-sm transition-colors uppercase tracking-wider text-sm shadow-sm">
                    Mua Ngay
                  </button>
                </div>
              </div>
            </div>

            {/* Product Description */}
            <div className="bg-white p-6 sm:p-10 shadow-sm border border-zinc-100 rounded-sm">
              <h2 className="text-2xl font-serif font-bold text-zinc-900 mb-6 border-b-2 border-amber-500 pb-3 inline-block">
                Chi Tiết Sản Phẩm
              </h2>
              <div className="prose prose-zinc max-w-none">
                <p>
                  <strong>L'Oréal Professionnel Majirel</strong> là dòng thuốc nhuộm tóc vĩnh viễn huyền thoại, được các nhà tạo mẫu tóc trên toàn thế giới tin dùng. Với công nghệ tiên tiến, Majirel không chỉ mang lại màu sắc tuyệt đẹp mà còn chăm sóc cấu trúc tóc.
                </p>
                <h3>Công dụng nổi bật:</h3>
                <ul>
                  <li>Che phủ hoàn hảo lên đến 100% tóc bạc.</li>
                  <li>Màu sắc chuẩn xác, rực rỡ và lâu phai.</li>
                  <li>Có khả năng nâng sáng hoặc làm tối đến 3 cấp độ.</li>
                  <li>Công nghệ Ionène G™ và Incell củng cố và bảo vệ sợi tóc, giúp tóc mềm mượt hơn sau khi nhuộm.</li>
                </ul>
                <h3>Hướng dẫn sử dụng:</h3>
                <p>
                  Pha thuốc nhuộm Majirel với trợ nhuộm L'Oréal Professionnel Cream Oxydant theo tỷ lệ 1:1.5. Thoa đều lên tóc khô, chưa gội. Thời gian phát triển màu thường là 35 phút. Xả sạch với nước và gội lại bằng dầu gội chuyên dụng cho tóc nhuộm.
                </p>
                <p><em>Lưu ý: Luôn thực hiện kiểm tra dị ứng 48 giờ trước khi sử dụng. Sản phẩm dành cho mục đích sử dụng chuyên nghiệp.</em></p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-1/3 xl:w-1/4 space-y-10">
            {/* Shopee CTA Banner */}
            <div className="bg-gradient-to-br from-[#ee4d2d] to-[#ff7337] rounded-sm p-1 shadow-lg relative overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <div className="bg-white p-8 text-center h-full flex flex-col items-center justify-center relative z-10">
                <div className="w-20 h-20 bg-[#fff0ed] rounded-full flex items-center justify-center mb-5 shadow-inner">
                  <ShoppingBag className="w-10 h-10 text-[#ee4d2d]" />
                </div>
                <h3 className="text-2xl font-bold text-zinc-900 mb-2">Gian Hàng Chính Hãng</h3>
                <p className="text-sm text-zinc-600 mb-8 leading-relaxed">
                  Mua sắm an tâm với 100% sản phẩm chính hãng và nhiều ưu đãi độc quyền trên Shopee Mall.
                </p>
                <a 
                  href="#" 
                  className="inline-flex items-center justify-center w-full py-3.5 px-4 bg-[#ee4d2d] hover:bg-[#d74123] text-white font-bold rounded-sm transition-colors uppercase tracking-wider text-sm shadow-md"
                >
                  Mua trên Shopee
                  <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>

            {/* Related Products */}
            <div className="bg-white border border-zinc-100 rounded-sm p-6 shadow-sm">
              <h3 className="text-lg font-serif font-bold text-zinc-900 mb-6 uppercase tracking-wider border-b-2 border-amber-500 pb-3 inline-block">
                Sản Phẩm Liên Quan
              </h3>
              <div className="space-y-6">
                {[
                  { id: 2, title: "Thuốc Nhuộm Wella Koleston Perfect ME+", image: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&w=100&q=80", price: "320.000đ" },
                  { id: 3, title: "Thuốc Nhuộm Schwarzkopf Igora Royal", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=100&q=80", price: "280.000đ" },
                  { id: 4, title: "Kem Nhuộm Dưỡng Tóc Garnier Nutrisse", image: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=100&q=80", price: "150.000đ" },
                ].map((product) => (
                  <Link to={`/product/${product.id}`} key={product.id} className="flex items-start group">
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-20 h-20 object-cover rounded-sm flex-shrink-0 border border-zinc-100"
                      referrerPolicy="no-referrer"
                    />
                    <div className="ml-4 flex flex-col justify-center h-20">
                      <h4 className="text-sm font-medium text-zinc-900 group-hover:text-amber-600 transition-colors line-clamp-2 leading-snug mb-1">
                        {product.title}
                      </h4>
                      <span className="text-sm font-bold text-amber-600">{product.price}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
