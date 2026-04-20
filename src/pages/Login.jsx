import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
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

    const res = login(form);

    if (!res.success) {
      setError(res.message);
    } else {
      nav("/");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden">
          

          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-12 text-center relative">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-5xl">
            </div>
            <h1 className="text-4xl font-bold text-white mt-8">Đăng nhập</h1>
          </div>


          <div className="p-8 pt-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-2xl">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="example@email.com"
                  className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-indigo-500 rounded-2xl text-base focus:ring-4 focus:ring-indigo-200 transition-all duration-300"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>


              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Mật khẩu
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-indigo-500 rounded-2xl text-base focus:ring-4 focus:ring-indigo-200 transition-all duration-300"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-5 text-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl 
                           hover:from-indigo-700 hover:to-purple-700 active:scale-95 transition-all duration-200
                           shadow-lg shadow-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/60 flex items-center justify-center gap-3"
              >
                {loading ? "Đang đăng nhập..." : "Đăng nhập ngay"}
              </button>
            </form>


            <p className="text-center mt-8 text-gray-600 dark:text-gray-400">
              Chưa có tài khoản?{" "}
              <Link
                to="/register"
                className="font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 underline-offset-4 hover:underline"
              >
                Đăng ký ngay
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