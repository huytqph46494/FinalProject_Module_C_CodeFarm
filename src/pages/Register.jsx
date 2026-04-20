import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "user",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!form.email || !form.password) {
      setError("Vui lòng nhập đầy đủ thông tin!");
      setLoading(false);
      return;
    }
    if (form.password.length < 3) {
      setError("Mật khẩu phải có ít nhất 3 ký tự!");
      setLoading(false);
      return;
    }

    const res = register(form);
    if (!res.success) {
      setError(res.message);
    } else {
      alert("Đăng ký thành công!");
      nav("/login");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card chính */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden">
          
          {/* Header bắt mắt */}
          <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-12 text-center relative">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-5xl">
              ✨
            </div>
            <h1 className="text-4xl font-bold text-white mt-8">Tạo tài khoản</h1>
          </div>

          {/* Form */}
          <div className="p-8 pt-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-2xl">
                  {error}
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Email của bạn
                </label>
                <input
                  type="email"
                  placeholder="example@email.com"
                  className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-fuchsia-500 rounded-2xl text-base focus:ring-4 focus:ring-fuchsia-200 transition-all duration-300"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Mật khẩu
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-fuchsia-500 rounded-2xl text-base focus:ring-4 focus:ring-fuchsia-200 transition-all duration-300"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Bạn là ai?
                </label>
                <select
                  className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-fuchsia-500 rounded-2xl text-base focus:ring-4 focus:ring-fuchsia-200 transition-all duration-300"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                  <option value="user">Người dùng</option>
                  <option value="admin">Quản trị viên</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-5 text-xl font-bold text-white bg-gradient-to-r from-fuchsia-600 to-pink-600 rounded-2xl 
                           hover:from-fuchsia-700 hover:to-pink-700 active:scale-95 transition-all duration-200
                           shadow-lg shadow-pink-500/50 hover:shadow-xl hover:shadow-pink-500/60 flex items-center justify-center gap-3"
              >
                {loading ? (
                  "Đang tạo tài khoản..."
                ) : (
                  <>
                    Đăng ký ngay
                  </>
                )}
              </button>
            </form>

            <p className="text-center mt-8 text-gray-600 dark:text-gray-400">
              Đã có tài khoản?{" "}
              <Link
                to="/login"
                className="font-semibold text-fuchsia-600 hover:text-fuchsia-700 dark:text-fuchsia-400 underline-offset-4 hover:underline"
              >
                Đăng nhập ngay
              </Link>
            </p>
          </div>
        </div>
        <p className="text-center text-white/70 text-sm mt-6">
            Trinh Quoc Huy
        </p>
      </div>
    </div>
  );
}