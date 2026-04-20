import { useBooks } from "../contexts/BookContext";
import { useAuth } from "../contexts/AuthContext";
import BookCard from "../components/BookCard";

export default function Home() {
  const { books } = useBooks();
  const { user } = useAuth();

  const availableBooks = books.filter(book => book.status === "available");
  const borrowedBooks = books.filter(book => book.status === "borrowed");

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
          Thư viện sách
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          {availableBooks.length} sách có sẵn • {borrowedBooks.length} sách đã mượn
        </p>
      </div>

      {/* Sách có sẵn để mượn */}
      {availableBooks.length > 0 && (
        <>
          <h2 className="text-2xl font-semibold mb-6 text-green-700 dark:text-green-400">
            Sách có sẵn để mượn ({availableBooks.length})
          </h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {availableBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </>
      )}

      {/* Sách đã được mượn */}
      {borrowedBooks.length > 0 && (
        <>
          <h2 className="text-2xl font-semibold mt-16 mb-6 text-red-700 dark:text-red-400">
            Sách đã có người mượn ({borrowedBooks.length})
          </h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {borrowedBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </>
      )}

      {books.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <p className="text-6xl mb-4"></p>
          <p>Thư viện hiện chưa có sách nào</p>
        </div>
      )}
    </div>
  );
}