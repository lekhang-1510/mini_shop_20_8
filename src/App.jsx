import { AppContent } from "./components/AppContent";
import { NavBar } from "./components/NavBar";
import { useShopApp } from "./hooks/useShopApp";


export default function App() {
  const app = useShopApp();

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      <NavBar
        page={app.page}
        currentUser={app.currentUser}
        cartItems={app.cartItems}
        onNavigate={app.navigate}
        onLogout={app.logout}
      />

      <main className="mx-auto px-4 py-8 max-w-5xl">
        <AppContent {...app} onSelectOrder={app.selectOrder} />
      </main>
    </div>
  );
}
