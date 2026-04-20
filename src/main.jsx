import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { AuthProvider } from "./contexts/AuthContext";
import { BookProvider } from "./contexts/BookContext";
import { BorrowProvider } from "./contexts/BorrowContext";
import { ThemeProvider } from "./contexts/ThemeContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>                    
    <ThemeProvider>
      <AuthProvider>
        <BookProvider>                    
          <BorrowProvider>                
            <App />
          </BorrowProvider>
        </BookProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);