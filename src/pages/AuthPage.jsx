import { useState } from "react";
import { Lock, Mail, UserRound } from "lucide-react";

// ================= ĐĂNG KÝ / ĐĂNG NHẬP =================
export function AuthPage({ onLogin, onRegister }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const submit = (event) => {
    event.preventDefault();
    const message = isRegistering
      ? onRegister(form.name.trim(), form.email.trim(), form.password)
      : onLogin(form.email.trim(), form.password);
    setError(message);
  };
  return (
    <div className="bg-white mx-auto p-6 border border-slate-200 rounded-2xl max-w-sm">
      <div className="flex bg-slate-100 mb-6 p-1 rounded-lg">
        <button
          type="button"
          onClick={() => {
            setIsRegistering(false);
            setError("");
          }}
          className={`flex-1 py-2 rounded-md text-sm font-medium ${!isRegistering ? "bg-white shadow-sm text-slate-800" : "text-slate-500"}`}
        >
          Đăng nhập
        </button>
        <button
          type="button"
          onClick={() => {
            setIsRegistering(true);
            setError("");
          }}
          className={`flex-1 py-2 rounded-md text-sm font-medium ${isRegistering ? "bg-white shadow-sm text-slate-800" : "text-slate-500"}`}
        >
          Đăng ký
        </button>
      </div>

      <form className="space-y-3" onSubmit={submit}>
        {isRegistering && (
          <div className="relative">
            <UserRound
              size={15}
              className="top-1/2 left-3 absolute text-slate-400 -translate-y-1/2"
            />
            <input
              required
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="Họ và tên"
              className="py-2 pr-3 pl-9 border border-slate-200 rounded-lg w-full text-sm"
            />
          </div>
        )}
        <div className="relative">
          <Mail
            size={15}
            className="top-1/2 left-3 absolute text-slate-400 -translate-y-1/2"
          />
          <input
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm({ ...form, email: event.target.value })
            }
            placeholder="Email"
            className="py-2 pr-3 pl-9 border border-slate-200 focus:border-slate-400 rounded-lg focus:outline-none w-full text-sm"
          />
        </div>
        <div className="relative">
          <Lock
            size={15}
            className="top-1/2 left-3 absolute text-slate-400 -translate-y-1/2"
          />
          <input
            type="password"
            value={form.password}
            onChange={(event) =>
              setForm({ ...form, password: event.target.value })
            }
            placeholder="Mật khẩu"
            className="py-2 pr-3 pl-9 border border-slate-200 focus:border-slate-400 rounded-lg focus:outline-none w-full text-sm"
          />
        </div>

        <button
          type="submit"
          className="bg-slate-800 hover:bg-slate-700 py-2.5 rounded-lg w-full font-medium text-white transition-colors"
        >
          {isRegistering ? "Đăng ký" : "Đăng nhập"}
        </button>
      </form>

      {error && <p className="mt-3 text-red-600 text-sm">{error}</p>}

      {!isRegistering && (
        <p className="mt-4 text-slate-400 text-xs text-center">
          Tài khoản demo: <span className="font-mono">demo@shop.vn</span> /{" "}
          <span className="font-mono">123456</span>
        </p>
      )}
    </div>
  );
}
