{/*import React, { useEffect, useState } from "react";
import { getBooks } from "../api";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const [books, setBooks] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (!localStorage.getItem("userEmail")) {
            navigate("/");
        }

        loadBooks();
    }, []);

    const loadBooks = async () => {
        const res = await getBooks();
        setBooks(res.data);
    };
    // Add to Cart
const addToCart = (book) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(book);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Book added to cart!");
};

// Delete Book (only frontend deletion)
const deleteBook = (id) => {
    const updated = books.filter(b => b.id !== id);
    setBooks(updated);
    alert("Book deleted!");

   
};
const styles = {
    table: {
        width: "90%",
        margin: "20px auto",
        borderCollapse: "collapse"
    },

    addBtn: {
        background: "green",
        color: "white",
        padding: "6px 12px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
    },
    
    delBtn: {
        background: "red",
        color: "white",
        padding: "6px 12px",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
    }
};



    return (
        <div>
            <Navbar />
            <h2 style={{ textAlign: "center" }}>Available Books</h2>

            <table style={styles.table}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Genre</th>
                        <th>Price</th>
                        <th>Year</th>
                        <th>In Stock</th>
                    </tr>
                </thead>

                <tbody>
    {books.map((book) => (
        <tr key={book.id}>
            <td>{book.id}</td>
            <td>{book.title}</td>
            <td>{book.author}</td>
            <td>{book.genre}</td>
            <td>{book.price} {book.currency}</td>
            <td>{book.published_year}</td>
            <td>{book.in_stock ? "Yes" : "No"}</td>

            <td>
                {/* ADD TO CART BUTTON */}
                {/*<button 
                    style={styles.addBtn}
                    onClick={() => addToCart(book)}
                >
                    Add to Cart
                </button>
            </td>

            <td>
                {/* DELETE BUTTON */}
               {/*} <button 
                    style={styles.delBtn}
                    onClick={() => deleteBook(book.id)}
                >
                    Delete
                </button>
            </td>
        </tr>
    ))}
</tbody>

            </table>
        </div>
    );
}

const styles = {
    table: {
        width: "90%",
        margin: "20px auto",
        borderCollapse: "collapse"
    }
};
*/}
import React, { useEffect, useState } from "react";
import { getBooks } from "../api";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const [books, setBooks] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (!localStorage.getItem("userEmail")) {
            navigate("/");
        }

        loadBooks();
    }, []);

    const loadBooks = async () => {
        const res = await getBooks();
        setBooks(res.data);
    };

    // Add to Cart
    const addToCart = (book) => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.push(book);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Book added to cart!");
    };

    // Delete Book (Frontend only)
    const deleteBook = (id) => {
        const updated = books.filter(b => b.id !== id);
        setBooks(updated);
        alert("Book deleted!");
    };

    return (
        <div style={styles.page}>
            <Navbar />

            <h2 style={styles.heading}>📚 Explore Popular Books</h2>

            <div style={styles.grid}>
                {books.map((book) => (
                    <div key={book.id} style={styles.card}>

                        {/* Book Title */}
                        <h3 style={styles.title}>{book.title}</h3>

                        {/* Author */}
                        <p style={styles.author}>✍️ {book.author}</p>

                        {/* Genre & Year */}
                        <p style={styles.genre}>{book.genre} • {book.published_year}</p>

                        {/* Price */}
                        <p style={styles.price}>₹ {book.price}</p>

                        {/* Buttons */}
                        <div style={styles.btnContainer}>
                            <button 
                                style={styles.addBtn}
                                onClick={() => addToCart(book)}
                            >
                                ➕ Add to Cart
                            </button>

                            <button 
                                style={styles.delBtn}
                                onClick={() => deleteBook(book.id)}
                            >
                                ❌ Delete
                            </button>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    page: {
        background: "#f0f2f5",
        minHeight: "100vh",
        paddingBottom: "40px"
    },

    heading: {
        textAlign: "center",
        marginTop: "20px",
        fontSize: "28px",
        fontWeight: "bold",
        color: "#333"
    },

    grid: {
        width: "90%",
        margin: "30px auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "20px"
    },

    card: {
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
        transition: "0.3s",
        cursor: "pointer",
        border: "1px solid #eee",
    },

    title: {
        fontSize: "20px",
        fontWeight: "bold",
        marginBottom: "10px",
        color: "#2c3e50"
    },

    author: {
        color: "#555",
        marginBottom: "5px"
    },

    genre: {
        color: "#777",
        marginBottom: "10px",
        fontStyle: "italic"
    },

    price: {
        fontWeight: "bold",
        color: "#0066cc",
        marginBottom: "15px",
        fontSize: "18px"
    },

    btnContainer: {
        display: "flex",
        justifyContent: "space-between",
        marginTop: "10px"
    },

    addBtn: {
        background: "green",
        color: "white",
        padding: "8px 12px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px"
    },

    delBtn: {
        background: "red",
        color: "white",
        padding: "8px 12px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px"
    }
};
