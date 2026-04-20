import { useState } from "react";
import { useBooks } from "../contexts/BookContext";

export default function Admin() {
  const { books, addBook, deleteBook, updateBook, toggleBorrowStatus } = useBooks();


  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");


  const [editingBook, setEditingBook] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAuthor, setEditAuthor] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editImage, setEditImage] = useState("");

  const handleAddBook = () => {
    if (!title.trim()) return;
    addBook({ title: title.trim(), author: author.trim(), category: category.trim(), image: image.trim() });
    setTitle(""); setAuthor(""); setCategory(""); setImage("");
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setEditTitle(book.title || "");
    setEditAuthor(book.author || "");
    setEditCategory(book.category || "");
    setEditImage(book.image || "");
  };

  const handleUpdate = () => {
    if (!editingBook || !editTitle.trim()) return;
    updateBook(editingBook.id, {
      title: editTitle.trim(),
      author: editAuthor.trim(),
      category: editCategory.trim(),
      image: editImage.trim() || null,
    });
    handleCancelEdit();
  };

  const handleCancelEdit = () => {
    setEditingBook(null);
    setEditTitle(""); setEditAuthor(""); setEditCategory(""); setEditImage("");
  };

  const handleDelete = (id, title) => {
    if (window.confirm(`Bạn có chắc muốn xóa sách "${title}" không?`)) {
      deleteBook(id);
    }
  };

  const handleToggleStatus = (book) => {
    if (book.status === "borrowed") {
      if (window.confirm(`Xác nhận trả sách "${book.title}"?`)) {
        toggleBorrowStatus(book.id);
      }
    } else {
      const borrower = prompt("Nhập tên người mượn sách:");
      if (borrower && borrower.trim()) {
        toggleBorrowStatus(book.id, borrower.trim());
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Admin Panel</h1>
          <p className="text-gray-600 dark:text-gray-400">Quản lý sách • {books.length} cuốn</p>
        </div>

        {/* Form thêm sách */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow p-8 mb-10">
          <h2 className="text-2xl font-semibold mb-6">Thêm sách mới</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Tên sách *" className="px-6 py-4 border border-gray-300 dark:border-gray-700 rounded-2xl focus:outline-none focus:border-indigo-500" />
            <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Tác giả" className="px-6 py-4 border border-gray-300 dark:border-gray-700 rounded-2xl focus:outline-none focus:border-indigo-500" />
            <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Thể loại" className="px-6 py-4 border border-gray-300 dark:border-gray-700 rounded-2xl focus:outline-none focus:border-indigo-500" />
            <input type="url" value={image} onChange={(e) => setImage(e.target.value)} placeholder="URL ảnh bìa" className="px-6 py-4 border border-gray-300 dark:border-gray-700 rounded-2xl focus:outline-none focus:border-indigo-500" />
          </div>
          <button onClick={handleAddBook} className="mt-6 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-2xl hover:brightness-110">
            ➕ Thêm sách
          </button>
        </div>

        {/* Danh sách sách */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow overflow-hidden">
          <div className="px-8 py-6 bg-gray-50 dark:bg-gray-800 border-b">
            <h3 className="font-semibold text-xl">Danh sách sách</h3>
          </div>

          {books.length === 0 ? (
            <div className="p-16 text-center text-gray-400">Chưa có sách nào</div>
          ) : (
            <div className="divide-y dark:divide-gray-700">
              {books.map((book) => (
                <div key={book.id} className="px-8 py-6 flex items-center gap-6 hover:bg-gray-50 dark:hover:bg-gray-800">
                  {/* Ảnh */}
                  <div className="w-20 h-28 flex-shrink-0 bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden">
                    {book.image ? (
                      <img src={book.image} alt={book.title} className="w-full h-full object-cover" onError={(e) => e.target.src = "https://via.placeholder.com/300x400?text=No+Image"} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-5xl">📖</div>
                    )}
                  </div>

                  {/* Thông tin */}
                  <div className="flex-1">
                    <p className="font-semibold text-xl">{book.title}</p>
                    {book.author && <p className="text-gray-600">Tác giả: {book.author}</p>}
                    {book.category && <p className="text-indigo-600 text-sm">{book.category}</p>}
                    
                    <div className="mt-2">
                      <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                        book.status === "borrowed" 
                          ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300" 
                          : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                      }`}>
                        {book.status === "borrowed" 
                          ? `Đã mượn bởi: ${book.borrowedBy || "Ai đó"}` 
                          : "Chưa có người mượn"}
                      </span>
                    </div>
                  </div>

                  {/* Nút hành động */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleToggleStatus(book)}
                      className={`px-5 py-2 text-sm font-medium rounded-xl transition ${
                        book.status === "borrowed"
                          ? "bg-orange-500 hover:bg-orange-600 text-white"
                          : "bg-blue-500 hover:bg-blue-600 text-white"
                      }`}
                    >
                      {book.status === "borrowed" ? "📥 Trả sách" : "📤 Cho mượn"}
                    </button>

                    <button onClick={() => handleEdit(book)} className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded-xl">✏️ Sửa</button>
                    <button onClick={() => handleDelete(book.id, book.title)} className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-xl">🗑️ Xóa</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal sửa sách (giữ nguyên như cũ) */}
      {editingBook && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 w-full max-w-lg">
            <h2 className="text-2xl font-bold mb-6">Sửa thông tin sách</h2>
            <div className="space-y-5">
              <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Tên sách *" className="w-full px-6 py-4 border rounded-2xl" />
              <input type="text" value={editAuthor} onChange={(e) => setEditAuthor(e.target.value)} placeholder="Tác giả" className="w-full px-6 py-4 border rounded-2xl" />
              <input type="text" value={editCategory} onChange={(e) => setEditCategory(e.target.value)} placeholder="Thể loại" className="w-full px-6 py-4 border rounded-2xl" />
              <input type="url" value={editImage} onChange={(e) => setEditImage(e.target.value)} placeholder="URL ảnh bìa" className="w-full px-6 py-4 border rounded-2xl" />
            </div>
            <div className="flex gap-4 mt-8">
              <button onClick={handleCancelEdit} className="flex-1 py-4 border rounded-2xl">Hủy</button>
              <button onClick={handleUpdate} className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl">Lưu thay đổi</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}