import { AuthPage } from "../pages/AuthPage";
import GitHub from "../pages/GitHub";
import { HomePage } from "../pages/HomePage";
import { OrderDetailPage } from "../pages/OrderDetailPage";
import { OrdersPage } from "../pages/OrdersPage";
import { ShopPage } from "../pages/ShopPage";

export function AppContent({
  page,
  currentUser,
  cartItems,
  orders,
  selectedOrderId,
  navigate,
  handleLogin,
  handleRegister,
  addToCart,
  changeQuantity,
  checkout,
  onSelectOrder,
}) {
  const pages = {
    home: (
      <HomePage
        onShop={() => navigate("shop")}
        onCategory={() => navigate("shop")}
      />
    ),
    auth: <AuthPage onLogin={handleLogin} onRegister={handleRegister} />,
    github: <GitHub />,
    shop: (
      <ShopPage
        cartItems={cartItems}
        onAdd={addToCart}
        onChangeQuantity={changeQuantity}
        onCheckout={checkout}
      />
    ),
    orders: (
      <OrdersPage
        currentUser={currentUser}
        orders={orders}
        onSelect={onSelectOrder}
        onShop={() => navigate("shop")}
      />
    ),
    "order-detail": (
      <OrderDetailPage
        order={orders.find((item) => item.id === selectedOrderId)}
        onBack={() => navigate("orders")}
      />
    ),
  };

  return pages[page] || pages.home;
}
