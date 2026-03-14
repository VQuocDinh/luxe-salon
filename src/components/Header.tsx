import { Search, ShoppingCart, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-zinc-950 text-white shadow-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Left: Logo & Nav */}
          <div className="flex items-center">
            <button className="p-2 -ml-2 mr-2 md:hidden text-zinc-400 hover:text-white">
              <Menu className="h-6 w-6" />
            </button>
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-serif font-bold tracking-wider text-white">
                LUXE<span className="text-amber-500">SALON</span>
              </span>
            </Link>
            <nav className="hidden md:flex ml-10 space-x-8">
              <Link to="/" className="text-zinc-300 hover:text-amber-500 font-medium transition-colors">Trang chủ</Link>
              <Link to="/posts" className="text-zinc-300 hover:text-amber-500 font-medium transition-colors">Bài viết</Link>
            </nav>
          </div>

          {/* Center: Search Bar & Right: Cart */}
          <div className="flex-1 flex items-center justify-end md:justify-center px-2 lg:ml-6">
            <div className="max-w-2xl w-full hidden md:flex items-center">
              <div className="relative w-full">
                <input
                  id="search"
                  name="search"
                  className="block w-full pl-4 pr-10 py-2.5 border border-zinc-700 rounded-l-sm leading-5 bg-zinc-900 text-white placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 sm:text-sm transition-colors duration-200"
                  placeholder="Tìm kiếm thuốc nhuộm, uốn tóc, phụ kiện..."
                  type="search"
                />
                <button className="absolute inset-y-0 right-0 px-4 flex items-center bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-r-sm transition-colors">
                  <Search className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
            
            {/* Mobile Search Icon */}
            <button className="p-2 md:hidden text-zinc-400 hover:text-white">
              <Search className="h-6 w-6" />
            </button>

            {/* Cart Icon immediately to the right */}
            <div className="ml-4 md:ml-6 flex items-center">
              <button className="relative p-2 text-zinc-300 hover:text-amber-500 transition-colors">
                <span className="sr-only">Giỏ hàng</span>
                <ShoppingCart className="h-6 w-6" />
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-zinc-950 transform translate-x-1/4 -translate-y-1/4 bg-amber-500 rounded-full">
                  3
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
