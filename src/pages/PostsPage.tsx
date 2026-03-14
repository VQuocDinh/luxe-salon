import { Link } from 'react-router-dom';
import { Clock, ShoppingBag, ChevronRight } from 'lucide-react';

const posts = [
  { id: 1, title: "Bí Quyết Nhuộm Balayage Hoàn Hảo Cho Người Mới Bắt Đầu", excerpt: "Khám phá kỹ thuật nhuộm Balayage đang làm mưa làm gió tại các salon hàng đầu...", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80", date: "14 Thg 3, 2026", category: "Hướng Dẫn" },
  { id: 2, title: "Top 10 Xu Hướng Màu Tóc Thu Đông 2026", excerpt: "Cập nhật ngay những màu tóc hứa hẹn sẽ bùng nổ trong mùa Thu Đông năm nay...", image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=800&q=80", date: "12 Thg 3, 2026", category: "Xu Hướng" },
  { id: 3, title: "Cách Chăm Sóc Tóc Uốn Tại Nhà Giữ Nếp Lâu", excerpt: "Hướng dẫn chi tiết cách gội, sấy và dưỡng để mái tóc uốn luôn bồng bềnh...", image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80", date: "10 Thg 3, 2026", category: "Chăm Sóc Tóc" },
  { id: 4, title: "Phân Biệt Các Loại Thuốc Nhuộm: Đâu Là Lựa Chọn Tốt Nhất?", excerpt: "Tìm hiểu sự khác biệt giữa thuốc nhuộm tạm thời, bán vĩnh viễn và vĩnh viễn...", image: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&w=800&q=80", date: "08 Thg 3, 2026", category: "Kiến Thức" },
  { id: 5, title: "Review Đánh Giá Máy Sấy Tóc Dyson Supersonic", excerpt: "Liệu chiếc máy sấy đắt đỏ này có thực sự 'thần thánh' như lời đồn? Cùng tìm hiểu...", image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80", date: "05 Thg 3, 2026", category: "Đánh Giá" },
  { id: 6, title: "Kỹ Thuật Cắt Tóc Layer Chuẩn Salon Hàn Quốc", excerpt: "Hướng dẫn từng bước cách cắt tóc layer tạo độ phồng tự nhiên cho khách hàng...", image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80", date: "01 Thg 3, 2026", category: "Hướng Dẫn" },
];

export default function PostsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 pt-8 pb-16">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-serif font-bold text-zinc-900 mb-4">Góc Chia Sẻ Kiến Thức</h1>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">Cập nhật những xu hướng tóc mới nhất, kỹ thuật salon chuyên nghiệp và bí quyết chăm sóc tóc hiệu quả.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-2/3 xl:w-3/4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map(post => (
                <Link to={`/post/${post.id}`} key={post.id} className="bg-white rounded-sm border border-zinc-200 overflow-hidden hover:shadow-lg transition-shadow group flex flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center px-3 py-1 bg-amber-500 text-zinc-950 text-xs font-bold uppercase tracking-wider rounded-sm shadow-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center text-xs text-zinc-500 mb-3">
                      <Clock className="w-3.5 h-3.5 mr-1.5" />
                      <time>{post.date}</time>
                    </div>
                    <h2 className="text-xl font-serif font-bold text-zinc-900 mb-3 group-hover:text-amber-600 transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-zinc-600 text-sm line-clamp-3 mb-4 flex-grow">
                      {post.excerpt}
                    </p>
                    <span className="text-amber-600 font-medium text-sm uppercase tracking-wider group-hover:text-amber-700 mt-auto inline-flex items-center">
                      Đọc tiếp <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-1/3 xl:w-1/4 space-y-10">
            {/* Recent Posts */}
            <div className="bg-white border border-zinc-100 rounded-sm p-6 shadow-sm">
              <h3 className="text-lg font-serif font-bold text-zinc-900 mb-6 uppercase tracking-wider border-b-2 border-amber-500 pb-3 inline-block">
                Bài Viết Gần Đây
              </h3>
              <div className="space-y-6">
                {[
                  { id: 2, title: "Top 10 Xu Hướng Màu Tóc Thu Đông 2026", image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=100&q=80", date: "12 Thg 3" },
                  { id: 3, title: "Cách Chăm Sóc Tóc Uốn Tại Nhà Giữ Nếp Lâu", image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=100&q=80", date: "10 Thg 3" },
                  { id: 4, title: "Phân Biệt Các Loại Thuốc Nhuộm Tốt Nhất", image: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&w=100&q=80", date: "08 Thg 3" },
                  { id: 5, title: "Review Đánh Giá Máy Sấy Tóc Dyson Supersonic", image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=100&q=80", date: "05 Thg 3" },
                ].map((post) => (
                  <Link to={`/post/${post.id}`} key={post.id} className="flex items-start group">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-20 h-20 object-cover rounded-sm flex-shrink-0 border border-zinc-100"
                      referrerPolicy="no-referrer"
                    />
                    <div className="ml-4 flex flex-col justify-center h-20">
                      <h4 className="text-sm font-medium text-zinc-900 group-hover:text-amber-600 transition-colors line-clamp-2 leading-snug mb-1">
                        {post.title}
                      </h4>
                      <span className="text-xs text-zinc-500">{post.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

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
          </aside>
        </div>
      </main>
    </div>
  );
}
