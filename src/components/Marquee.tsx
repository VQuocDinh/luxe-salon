export default function Marquee({ text }: { text?: string }) {
  const defaultText = "✨ SIÊU SALE: Giảm đến 50% Thuốc nhuộm cao cấp! • 🚚 MIỄN PHÍ VẬN CHUYỂN đơn từ 500k • 🌟 HÀNG MỚI VỀ: Thuốc uốn chuyên nghiệp •";
  const content = text || defaultText;
  
  return (
    <div className="bg-zinc-950 text-amber-500 py-3 overflow-hidden relative flex items-center border-y border-zinc-800 my-8">
      <div className="absolute left-0 bg-zinc-950 z-10 px-4 py-3 font-bold uppercase text-sm tracking-widest h-full flex items-center border-r border-zinc-800 shadow-[4px_0_12px_rgba(0,0,0,0.5)]">
        <span className="hidden sm:inline">NỔI BẬT</span>
        <span className="sm:hidden">HOT</span>
      </div>
      <div className="flex whitespace-nowrap animate-marquee pl-[120px] sm:pl-[140px]">
        <div className="flex items-center">
          <span className="mx-4 text-sm font-medium tracking-wide">{content}</span>
          <span className="mx-4 text-sm font-medium tracking-wide">{content}</span>
          <span className="mx-4 text-sm font-medium tracking-wide">{content}</span>
          <span className="mx-4 text-sm font-medium tracking-wide">{content}</span>
        </div>
      </div>
    </div>
  );
}
