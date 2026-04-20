import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { dark, setDark } = useTheme();

  const handleLogout = () => {
    if (window.confirm("Bạn có chắc muốn đăng xuất không?")) {
      logout();
    }
  };

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          

          <div className="flex items-center gap-3">
            <Link to="/" className="text-2xl font-bold text-gray-800 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition">
              10 điểm nha Thầy
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-8 text-lg">
            <Link 
              to="/" 
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-medium"
            >
              Trang chủ
            </Link>
            <Link 
              to="/dashboard" 
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-medium"
            >
              Thống kê 
            </Link>
            {user?.role === "admin" && (
              <Link 
                to="/admin" 
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition font-medium"
              >
                Quản trị
              </Link>
            )}
          </div>
          <div className="flex items-center gap-4">
            

            <button
              onClick={() => setDark(!dark)}
              className="w-10 h-10 flex items-center justify-center rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition text-xl"
              title={dark ? "Chế độ sáng" : "Chế độ tối"}
            >
              {/* {dark ? "☀️" : "🌙"} */}
            </button>


            {user && (
              <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-2xl">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-800 dark:text-white">
                    {user.name || user.email?.split('@')[0]}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {user.role === "admin" ? "Quản trị viên" : "Thành viên"}
                  </p>
                </div>
                <div className="w-9 h-9 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-semibold">
                  {(user.name || user.email || "U")[0].toUpperCase()}
                </div>
              </div>
            )}


            <button
              onClick={handleLogout}
              className="px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white font-medium rounded-2xl transition flex items-center gap-2"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </div>


      <div className="md:hidden border-t border-gray-200 dark:border-gray-700 px-6 py-3 flex gap-6 text-sm">
        <Link to="/" className="hover:text-indigo-600">Trang chủ</Link>
        <Link to="/dashboard" className="hover:text-indigo-600">Dashboard</Link>
        {user?.role === "admin" && <Link to="/admin" className="hover:text-indigo-600">Admin</Link>}
      </div>
    </nav>
  );
}