import { Facebook, ShoppingBag, ChevronRight, Clock, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import Marquee from '../components/Marquee';

export default function PostDetail() {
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
                <Link to="/posts" className="hover:text-zinc-900 transition-colors">Bài viết</Link>
              </div>
            </li>
            <li aria-current="page">
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1" />
                <span className="text-zinc-900 font-medium truncate max-w-[200px] sm:max-w-none">
                  Bí Quyết Nhuộm Balayage Hoàn Hảo
                </span>
              </div>
            </li>
          </ol>
        </nav>

        <Marquee text="🔥 FLASH SALE: Mua 2 Tặng 1 tất cả Thuốc Uốn! • 🚚 MIỄN PHÍ VẬN CHUYỂN đơn từ 500k •" />

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <article className="lg:w-2/3 xl:w-3/4 bg-white p-6 sm:p-10 shadow-sm border border-zinc-100 rounded-sm">
            <header className="mb-10">
              <div className="flex items-center gap-2 mb-6">
                <span className="inline-flex items-center px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider rounded-sm">
                  <Tag className="w-3 h-3 mr-1" /> Hướng Dẫn
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-zinc-900 leading-tight mb-6">
                Bí Quyết Nhuộm Balayage Hoàn Hảo Cho Người Mới Bắt Đầu
              </h1>
              
              <div className="flex items-center text-sm text-zinc-500 space-x-6 border-b border-zinc-100 pb-8">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-zinc-200 overflow-hidden mr-3">
                    <img src="https://images.unsplash.com/photo-1580618864180-f6d7d39b8ffc?auto=format&fit=crop&w=100&q=80" alt="Tác giả" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="font-medium text-zinc-900">Elena Rossi</p>
                    <p className="text-xs">Chuyên Gia Nhuộm Màu</p>
                  </div>
                </div>
                <div className="flex items-center border-l border-zinc-200 pl-6">
                  <Clock className="w-4 h-4 mr-2" />
                  <time dateTime="2026-03-14">14 Tháng 3, 2026</time>
                </div>
              </div>
            </header>

            <div className="prose prose-lg prose-zinc max-w-none">
              <img 
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=80" 
                alt="Kỹ thuật Balayage" 
                className="w-full rounded-sm mb-10 object-cover aspect-[2/1] shadow-sm"
                referrerPolicy="no-referrer"
              />
              
              <p className="text-xl text-zinc-600 font-medium mb-8 leading-relaxed">
                Balayage vẫn là một trong những dịch vụ salon được yêu cầu nhiều nhất trên toàn cầu. Để đạt được sự pha trộn liền mạch, tự nhiên như ánh nắng mặt trời đòi hỏi sự chính xác, sản phẩm phù hợp và sự hiểu biết về động lực nâng sáng của tóc.
              </p>

              <h2 className="text-2xl font-serif font-bold text-zinc-900 mt-12 mb-6">1. Chia Tóc Là Yếu Tố Quyết Định</h2>
              <p className="mb-6 text-zinc-700 leading-relaxed">
                Trước khi pha bất kỳ loại thuốc tẩy nào, hãy đảm bảo việc chia tóc của bạn là hoàn hảo. Làm việc theo mô hình xếp gạch bắt đầu từ gáy. Các phần tóc sạch sẽ ngăn ngừa việc lem màu và đảm bảo bạn có toàn quyền kiểm soát quá trình quét màu.
              </p>

              <div className="bg-zinc-50 border-l-4 border-amber-500 p-8 my-10 rounded-r-sm">
                <h3 className="text-lg font-bold text-zinc-900 mb-4">Mẹo Chuyên Gia: Chọn Sản Phẩm</h3>
                <p className="text-zinc-700">
                  Luôn sử dụng thuốc tẩy gốc đất sét cho balayage ngoài trời. Đất sét tạo thành một lớp vỏ cứng bên ngoài bao bọc độ ẩm bên trong, cho phép thuốc tẩy tiếp tục nâng sáng mà không bị khô hoặc lem sang các phần tóc bên dưới.
                </p>
              </div>

              <h2 className="text-2xl font-serif font-bold text-zinc-900 mt-12 mb-6">2. Kỹ Thuật Quét Màu</h2>
              <p className="mb-6 text-zinc-700 leading-relaxed">
                Giữ cọ của bạn theo chiều dọc để có sự pha trộn mềm mại hơn và theo chiều ngang để có độ bão hòa tối đa. Độ căng là rất quan trọng—kéo căng tóc để tạo ra một bề mặt mịn màng cho cọ của bạn lướt qua.
              </p>

              <img 
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80" 
                alt="Kỹ thuật quét màu" 
                className="w-full rounded-sm my-10 object-cover shadow-sm"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Post Footer: Share Button */}
            <div className="mt-16 pt-8 border-t border-zinc-200">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-50 p-6 rounded-sm">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900">Bài viết này có hữu ích?</h3>
                  <p className="text-sm text-zinc-500">Chia sẻ hướng dẫn này với bạn bè của bạn.</p>
                </div>
                <button className="flex items-center px-8 py-3.5 bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold rounded-sm transition-colors shadow-sm w-full sm:w-auto justify-center">
                  <Facebook className="w-5 h-5 mr-2" />
                  Chia sẻ lên Facebook
                </button>
              </div>
            </div>

            {/* Similar Posts */}
            <div className="mt-16 pt-8 border-t border-zinc-200">
              <h3 className="text-2xl font-serif font-bold text-zinc-900 mb-8">Bài Viết Tương Tự</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { id: 6, title: "Kỹ Thuật Cắt Tóc Layer Chuẩn Salon Hàn Quốc", image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80", date: "01 Thg 3, 2026" },
                  { id: 2, title: "Top 10 Xu Hướng Màu Tóc Thu Đông 2026", image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=600&q=80", date: "12 Thg 3, 2026" }
                ].map((post) => (
                  <Link to={`/post/${post.id}`} key={post.id} className="group block">
                    <div className="aspect-[16/9] rounded-sm overflow-hidden mb-4">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                    </div>
                    <h4 className="text-lg font-bold text-zinc-900 group-hover:text-amber-600 transition-colors mb-2 line-clamp-2">{post.title}</h4>
                    <span className="text-sm text-zinc-500">{post.date}</span>
                  </Link>
                ))}
              </div>
            </div>
          </article>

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
