import React from "react";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

export default function Cart() {
    const navigate = useNavigate();
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const removeItem = (index) => {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        window.location.reload();
    };

    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <div style={styles.page}>
            <Navbar />

            <h2 style={styles.heading}>🛒 Your Cart</h2>

            {cart.length === 0 ? (
                <h3 style={{ textAlign: "center" }}>Cart is Empty</h3>
            ) : (
                <div style={styles.cartBox}>
                    {cart.map((item, index) => (
                        <div key={index} style={styles.itemCard}>
                            <h3>{item.title}</h3>
                            <p><strong>Author:</strong> {item.author}</p>
                            <p><strong>Price:</strong> ₹{item.price}</p>

                            <button 
                                style={styles.removeBtn}
                                onClick={() => removeItem(index)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {cart.length > 0 && (
                <div style={styles.totalBox}>
                    <h3>Total Price: ₹{totalPrice}</h3>

                    <button style={styles.backBtn} onClick={() => navigate("/dashboard")}>
                        ← Back to Books
                    </button>
                </div>
            )}
        </div>
    );
}

const styles = {
    page: {
        background: "#333842ff",
        minHeight: "100vh",
        paddingBottom: "30px"
    },
    heading: {
        textAlign: "center",
        margin: "20px 0",
        fontSize: "28px",
        color:"black",
        
    },
    cartBox: {
        width: "80%",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "15px"
    },
    itemCard: {
        background: "#300b0bff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    },
    removeBtn: {
        marginTop: "10px",
        background: "#c0392b",
        color: "white",
        padding: "8px 12px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
    },
    totalBox: {
        textAlign: "center",
        marginTop: "30px"
    },
    backBtn: {
        marginTop: "10px",
        background: "#0f1112c8",
        color: "white",
        padding: "10px 20px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px"
    }
};
