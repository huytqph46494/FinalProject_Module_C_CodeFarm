    import { createContext, useContext, useState, useEffect } from "react";

    const BookContext = createContext();

    export const useBooks = () => {
    const context = useContext(BookContext);
    if (!context) {
        throw new Error("useBooks must be used within a BookProvider");
    }
    return context;
    };

    export const BookProvider = ({ children }) => {
    const [books, setBooks] = useState(() => {
        const saved = localStorage.getItem("books");
        return saved ? JSON.parse(saved) : [];
    });

    // Lưu vào localStorage mỗi khi books thay đổi
    useEffect(() => {
        localStorage.setItem("books", JSON.stringify(books));
    }, [books]);

    const addBook = (book) => {
        const newBook = {
        ...book,
        id: Date.now().toString(),
        status: "available",
        borrowedBy: null,
        borrowDate: null,
        };
        setBooks((prev) => [...prev, newBook]);
    };

    const deleteBook = (id) => {
        setBooks((prev) => prev.filter((book) => book.id !== id));
    };

    // Hàm cập nhật sách chính (được BorrowContext sử dụng)
    const updateBook = (id, updatedData) => {
  setBooks((prev) =>
    prev.map((book) =>
      String(book.id) === String(id)   // 🔥 FIX Ở ĐÂY
        ? { ...book, ...updatedData }
        : book
    )
  );
};

    // (Giữ lại nếu bạn cần, nhưng không khuyến khích dùng song song với updateBook)
    const toggleBorrowStatus = (id, borrowerName = null) => {
        setBooks((prev) =>
        prev.map((book) => {
            if (book.id === id) {
            const isReturning = book.status === "borrowed";
            return {
                ...book,
                status: isReturning ? "available" : "borrowed",
                borrowedBy: isReturning ? null : borrowerName,
                borrowDate: isReturning ? null : new Date().toISOString(),
            };
            }
            return book;
        })
        );
    };

    return (
        <BookContext.Provider
        value={{
            books,
            addBook,
            deleteBook,
            updateBook,
            toggleBorrowStatus,
        }}
        >
        {children}
        </BookContext.Provider>
    );
    };