import { useBooks } from "../contexts/BookContext";
import { useBorrow } from "../contexts/BorrowContext";
import { useAuth } from "../contexts/AuthContext";
import { useEffect, useState } from "react";

export default function BookCard({ book }) {
  const { books } = useBooks();
  const { canBorrowBook, borrowBook } = useBorrow();
  const { user } = useAuth();

  const userId = user?.email;


  const [currentBook, setCurrentBook] = useState(() => 
    books.find((b) => b.id === book.id) || book
  );


  useEffect(() => {
    const updated = books.find((b) => b.id === book.id) || book;
    setCurrentBook(updated);
    console.log(`[Update] ${book.title} status mới: ${updated.status}`);
  }, [books, book.id, book]);

  const isAvailable =
  (currentBook.status || "available") === "available" &&
  canBorrowBook(book.id);


  const handleBorrow = () => {
    if (!isAvailable) {
      console.log(`[Click] Không thể mượn ${book.id} - isAvailable = false`);
      return;
    }

    if (!userId) {
      alert("Vui lòng đăng nhập để mượn sách!");
      return;
    }

    const success = borrowBook(userId, book.id);
    if (success) {
      console.log(`ĐÃ MƯỢN THÀNH CÔNG: ${book.title}`);
    }
  };

  return (
    <div className="group bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
      
      <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 overflow-hidden">
        {book.image ? (
          <img
            src={book.image}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/400x300?text=No+Image";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-7xl opacity-75">📖</div>
        )}

        <div className="absolute top-4 right-4">
          <span
            className={`px-4 py-1.5 text-xs font-semibold rounded-2xl shadow-sm ${
              isAvailable ? "bg-green-500 text-white" : "bg-red-500 text-white"
            }`}
          >
            {isAvailable ? "Có sẵn" : "Đã mượn"}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-bold text-xl leading-tight text-gray-800 dark:text-white line-clamp-2 mb-2">
          {book.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
          {book.author || "Không rõ tác giả"}
        </p>

        {book.description && (
          <p className="text-gray-500 dark:text-gray-500 text-sm line-clamp-3 mb-5">
            {book.description}
          </p>
        )}

        <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400 mb-6">
          <span>{book.category || "Chưa phân loại"}</span>
          {book.rating && <span> {book.rating}</span>}
        </div>

        {!isAvailable && currentBook.borrowedBy && (
          <div className="mb-5 p-3 bg-red-50 dark:bg-red-950/50 rounded-2xl text-sm">
            <p className="text-red-700 dark:text-red-400 font-medium">Đang được mượn bởi:</p>
            <p className="text-red-600 dark:text-red-300 font-semibold">{currentBook.borrowedBy}</p>
            {currentBook.borrowDate && (
              <p className="text-xs text-red-500 mt-1">
                Từ: {new Date(currentBook.borrowDate).toLocaleDateString("vi-VN")}
              </p>
            )}
          </div>
        )}

        <button
          onClick={handleBorrow}
          disabled={!isAvailable || !userId}
          className={`w-full py-3.5 font-semibold text-lg rounded-2xl transition-all duration-200 flex items-center justify-center gap-2
            ${isAvailable && userId
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/30 active:scale-[0.97]"
              : "bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed"}
          `}
        >
          {isAvailable ? "Mượn sách ngay" : "Đã có người mượn"}
        </button>
      </div>
    </div>
  );
}