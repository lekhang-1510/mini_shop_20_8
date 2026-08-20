import { Github, Home, ShoppingCart, User, Package } from "lucide-react";

// ================= NAVBAR ================= //
export function NavBar({ page, currentUser, cartItems, onNavigate, onLogout }) {
  const items = [
    ["home", Home, "Trang chủ"],
    [
      "shop",
      ShoppingCart,
      `Mua hàng${cartItems.length ? ` (${cartItems.reduce((sum, item) => sum + item.quantity, 0)})` : ""}`,
    ],
    ["orders", Package, "Đơn hàng"],
    ["github", Github, "Github"],
  ];
  return (
    <header className="top-0 z-10 sticky bg-white border-slate-200 border-b">
      <div className="flex justify-between items-center mx-auto px-4 max-w-5xl h-16">
        <div className="font-bold text-slate-800 text-lg">🛍️ MiniShop</div>
        <nav className="flex items-center gap-1">
          {items.map(([target, Icon, label]) => (
            <button
              key={target}
              onClick={() => onNavigate(target)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium ${page === target ? "bg-slate-800 text-white" : "text-slate-600 hover:bg-slate-100"}`}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
          {currentUser ? (
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium"
            >
              <User size={16} /> Đăng xuất
            </button>
          ) : (
            <button
              onClick={() => onNavigate("auth")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium ${page === "auth" ? "bg-slate-800 text-white" : "text-slate-600 hover:bg-slate-100"}`}
            >
              <User size={16} /> Đăng nhập
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
