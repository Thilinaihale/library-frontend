import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { Book } from '../types';

interface BookContextType {
    books: Book[];
    addBook: (book: Book) => void;
    updateBook: (book: Book) => void;
    deleteBook: (id: string) => void;
}

const BookContext = createContext<BookContextType | undefined>(undefined);

export const BookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [books, setBooks] = useState<Book[]>([
        { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', isbn: '978-0743273565', available: true, coverUrl: 'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg' },
        { id: '2', title: 'Clean Code', author: 'Robert C. Martin', category: 'Technology', isbn: '978-0132350884', available: true, coverUrl: 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg' },
        { id: '3', title: '1984', author: 'George Orwell', category: 'Fiction', isbn: '978-0451524935', available: false, coverUrl: 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg' },
        { id: '4', title: 'The Pragmatic Programmer', author: 'Andrew Hunt', category: 'Technology', isbn: '978-0201616224', available: true, coverUrl: 'https://covers.openlibrary.org/b/isbn/9780201616224-L.jpg' },
        { id: '5', title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Fiction', isbn: '978-0061120084', available: true, coverUrl: 'https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg' },
        { id: '6', title: 'Sapiens', author: 'Yuval Noah Harari', category: 'History', isbn: '978-0062316097', available: false, coverUrl: 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg' },
        { id: '7', title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', category: 'Technology', isbn: '978-0262033848', available: true, coverUrl: 'https://covers.openlibrary.org/b/isbn/9780262033848-L.jpg' },
        { id: '8', title: 'The Art of War', author: 'Sun Tzu', category: 'History', isbn: '978-1590302255', available: true, coverUrl: 'https://covers.openlibrary.org/b/isbn/9781590302255-L.jpg' },
        { id: '9', title: 'Cosmos', author: 'Carl Sagan', category: 'Science', isbn: '978-0345331309', available: true, coverUrl: 'https://covers.openlibrary.org/b/isbn/9780345331309-L.jpg' },
        { id: '10', title: 'Brief Answers to the Big Questions', author: 'Stephen Hawking', category: 'Science', isbn: '978-1984819192', available: false, coverUrl: 'https://covers.openlibrary.org/b/isbn/9781984819192-L.jpg' },
    ]);

    const addBook = (book: Book) => {
        setBooks([...books, book]);
    };

    const updateBook = (updatedBook: Book) => {
        setBooks(books.map((b) => (b.id === updatedBook.id ? updatedBook : b)));
    };

    const deleteBook = (id: string) => {
        setBooks(books.filter((b) => b.id !== id));
    };

    return (
        <BookContext.Provider value={{ books, addBook, updateBook, deleteBook }}>
            {children}
        </BookContext.Provider>
    );
};

export const useBooks = () => {
    const context = useContext(BookContext);
    if (!context) {
        throw new Error('useBooks must be used within a BookProvider');
    }
    return context;
};
