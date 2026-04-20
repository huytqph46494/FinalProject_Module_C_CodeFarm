import { createContext, useContext, useState, useEffect } from "react";
import { useBooks } from "./BookContext";

const BorrowContext = createContext();

export const useBorrow = () => {
  const context = useContext(BorrowContext);
  if (!context) {
    throw new Error("useBorrow must be used within a BorrowProvider");
  }
  return context;
};

export const BorrowProvider = ({ children }) => {
  const [borrows, setBorrows] = useState(() => {
    const saved = localStorage.getItem("borrows");
    return saved ? JSON.parse(saved) : [];
  });

  const { books, updateBook } = useBooks();

  useEffect(() => {
    localStorage.setItem("borrows", JSON.stringify(borrows));
  }, [borrows]);


  useEffect(() => {
    setBorrows((prev) =>
      prev.filter((borrow) => {
        const book = books.find(
          (b) => String(b.id) === String(borrow.bookId)
        );
        return book;
      })
    );
  }, [books]);

  // ✅ CHECK BORROW
  const canBorrowBook = (bookId) => {
    const book = books.find(
      (b) => String(b.id) === String(bookId)
    );

    if (!book) return false;

    if ((book.status || "available") !== "available") return false;

    const active = borrows.some(
      (b) =>
        String(b.bookId) === String(bookId) &&
        b.status === "borrowed"
    );

    return !active;
  };


  const borrowBook = (userId, bookId) => {
    if (!userId) {
      alert("Vui lòng đăng nhập!");
      return false;
    }

    const book = books.find(
      (b) => String(b.id) === String(bookId)
    );

    if (!book) return false;

    if (!canBorrowBook(bookId)) {
      alert("Sách đang được mượn!");
      return false;
    }

    const now = new Date();

    updateBook(bookId, {
      status: "borrowed",
      borrowedBy: userId,
      borrowDate: now.toISOString(),
    });

    const newBorrow = {
      id: Date.now().toString(),
      userId,
      bookId: String(bookId),
      status: "borrowed",
      borrowDate: now.toISOString(),
      dueDate: new Date(now.getTime() + 14 * 86400000).toISOString(),
    };

    setBorrows((prev) => [...prev, newBorrow]);

    return true;
  };


  const returnBook = (borrowId, bookId) => {
    setBorrows((prev) =>
      prev.map((b) =>
        b.id === borrowId
          ? { ...b, status: "returned" }
          : b
      )
    );

    updateBook(String(bookId), {
  status: "available",
  borrowedBy: null,
  borrowDate: null,
});

    return true;
  };

  return (
    <BorrowContext.Provider
      value={{
        borrows,
        borrowBook,
        returnBook,
        canBorrowBook,
      }}
    >
      {children}
    </BorrowContext.Provider>
  );
};
