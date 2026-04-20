import { useBorrow } from "../contexts/BorrowContext";
import { useAuth } from "../contexts/AuthContext";
import { useBooks } from "../contexts/BookContext";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from "recharts";

const COLORS = ['#ef4444', '#22c55e'];

export default function Dashboard() {
  const { borrows, returnBook } = useBorrow();
  const { user } = useAuth();
  const { books } = useBooks();

  const myBorrows = borrows.filter(b => b.userId === user?.email);

  const borrowedCount = myBorrows.length;
  const returnedCount = myBorrows.filter(b => b.status === "returned").length;
  const currentlyBorrowed = myBorrows.filter(b => b.status === "borrowed").length;

  // Dữ liệu Bar Chart
  const barData = [
    { name: "Tổng đã mượn", value: borrowedCount },
    { name: "Đang mượn", value: currentlyBorrowed },
    { name: "Đã trả", value: returnedCount },
  ];

  // Dữ liệu Pie Chart
  const pieData = [
    { name: "Đang mượn", value: currentlyBorrowed },
    { name: "Đã trả", value: returnedCount },
  ].filter(item => item.value > 0);

  if (!user) {
    return (
      <div className="p-8 text-center text-gray-500 dark:text-gray-400">
        Vui lòng đăng nhập để xem Dashboard cá nhân
      </div>
    );
  }

  const handleReturnBook = (borrowId, bookId, bookTitle) => {
    if (window.confirm(`Bạn có chắc muốn trả sách "${bookTitle}" không?`)) {
      returnBook(borrowId, bookId);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-2 text-gray-800 dark:text-white">
        Dashboard cá nhân
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-10">
        Xin chào, <span className="font-medium">{user.email}</span>
      </p>

      {/* Thống kê nhanh */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow flex flex-col">
          <p className="text-gray-500 text-sm">Tổng sách đã mượn</p>
          <p className="text-5xl font-bold mt-3 text-indigo-600">{borrowedCount}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow flex flex-col">
          <p className="text-gray-500 text-sm">Sách đang mượn</p>
          <p className="text-5xl font-bold mt-3 text-red-600">{currentlyBorrowed}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow flex flex-col">
          <p className="text-gray-500 text-sm">Sách đã trả</p>
          <p className="text-5xl font-bold mt-3 text-green-600">{returnedCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow">
          <h2 className="text-xl font-semibold mb-6">Thống kê hoạt động mượn sách</h2>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" radius={8}>
                {barData.map((entry, index) => (
                  <Cell 
                    key={`bar-${index}`} 
                    fill={index === 0 ? "#6366f1" : index === 1 ? "#ef4444" : "#22c55e"} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow">
          <h2 className="text-xl font-semibold mb-6">Tỉ lệ sách đang mượn / đã trả</h2>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={75}
                  outerRadius={120}
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[320px] flex items-center justify-center text-gray-500 dark:text-gray-400">
              Bạn chưa có hoạt động mượn sách nào
            </div>
          )}
        </div>
      </div>


      {myBorrows.length > 0 ? (
        <div className="mt-12 bg-white dark:bg-gray-900 p-8 rounded-3xl shadow">
          <h2 className="text-xl font-semibold mb-6">Lịch sử mượn sách ({myBorrows.length})</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b dark:border-gray-700">
                  <th className="text-left py-4">Tên sách</th>
                  <th className="text-left py-4">Ngày mượn</th>
                  <th className="text-left py-4">Hạn trả</th>
                  <th className="text-center py-4">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-gray-700">
                {myBorrows.map((borrow) => {
                  const book = books.find(b => String(b.id) === String(borrow.bookId));
                  const isReturned = borrow.status === "returned";

                  return (
                    <tr key={borrow.id}>
                      <td className="py-4 font-medium">{book?.title || "Sách không tồn tại"}</td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {new Date(borrow.borrowDate).toLocaleDateString('vi-VN')}
                      </td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {new Date(borrow.returnDate).toLocaleDateString('vi-VN')}
                      </td>
                      <td className="py-4 text-center">
                        <span className={`px-4 py-1 rounded-full text-xs font-medium ${
                          isReturned 
                            ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" 
                            : "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300"
                        }`}>
                          {isReturned ? "Đã trả" : "Đang mượn"}
                        </span>

                        {/* Nút Trả sách */}
                        {!isReturned && (
                          <button
                            onClick={() => handleReturnBook(borrow.id, borrow.bookId, book?.title)}
                            className="ml-6 px-5 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-medium rounded-2xl transition-all active:scale-95"
                          >
                            Trả sách
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="mt-12 text-center py-16 bg-white dark:bg-gray-900 rounded-3xl shadow">
          <p className="text-6xl mb-4"></p>
          <p className="text-gray-500 dark:text-gray-400">Bạn chưa mượn sách nào</p>
          <p className="text-sm text-gray-400 mt-2">Hãy quay lại Trang chủ để mượn sách nhé!</p>
        </div>
      )}
    </div>
  );
}