import { useEffect, useState } from "react";
import { INITIAL_ORDERS, INITIAL_USERS } from "../data/mockData";

export function useShopApp() {
  const [page, setPage] = useState("home");
  const [users, setUsers] = useState(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const navigate = (nextPage) => {
    if (nextPage === "orders" && !currentUser) {
      setPage("auth");
      return;
    }
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [page]);

  const handleLogin = (email, password) => {
    const user = users.find(
      (item) => item.email === email && item.password === password,
    );
    if (!user) return "Email hoặc mật khẩu không đúng.";
    setCurrentUser(user);
    navigate("shop");
    return "";
  };

  const handleRegister = (name, email, password) => {
    if (!name || !email || !password) return "Vui lòng điền đầy đủ thông tin.";
    if (users.some((item) => item.email === email))
      return "Email này đã được đăng ký.";
    const user = { name, email, password };
    setUsers((items) => [...items, user]);
    setCurrentUser(user);
    navigate("shop");
    return "";
  };

  const addToCart = (product) => {
    setCartItems((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing)
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      return [...items, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (productId, amount) => {
    setCartItems((items) =>
      items.flatMap((item) => {
        if (item.id !== productId) return [item];
        const quantity = item.quantity + amount;
        return quantity > 0 ? [{ ...item, quantity }] : [];
      }),
    );
  };

  const checkout = () => {
    if (!currentUser) {
      navigate("auth");
      return;
    }
    if (!cartItems.length) return;
    const order = {
      id: `DH${1001 + orders.length}`,
      userEmail: currentUser.email,
      date: new Date().toISOString().slice(0, 10),
      status: "Đang xử lý",
      items: cartItems.map((item) => ({ ...item })),
    };
    setOrders((items) => [order, ...items]);
    setCartItems([]);
    setSelectedOrderId(order.id);
    navigate("order-detail");
  };

  const selectOrder = (orderId) => {
    setSelectedOrderId(orderId);
    navigate("order-detail");
  };

  const logout = () => {
    setCurrentUser(null);
    setCartItems([]);
    navigate("home");
  };

  return {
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
    selectOrder,
    logout,
  };
}
