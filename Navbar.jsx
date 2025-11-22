import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const email = localStorage.getItem("userEmail");
    const navigate = useNavigate();

    const cartCount = JSON.parse(localStorage.getItem("cart"))?.length || 0;

    const [count, setCount] = React.useState(cartCount);

    React.useEffect(() => {
        const refreshCart = () => {
            setCount(JSON.parse(localStorage.getItem("cart"))?.length || 0);
        };

        window.addEventListener("storage", refreshCart);
        return () => window.removeEventListener("storage", refreshCart);
    }, []);

    const logout = () => {
        localStorage.removeItem("userEmail");
        navigate("/");
    };

    return (
        <div style={styles.nav}>
            <h3>📚 Book Store</h3>

            <div style={styles.right}>
                <span>👤 {email}</span>

                {/* Cart Navigate Button */}
                <span 
                    style={styles.cart}
                    onClick={() => navigate("/cart")}
                >
                    🛒 Cart ({count})
                </span>

                <button onClick={logout} style={styles.btnLogout}>Logout</button>
            </div>
        </div>
    );
}

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        background: "#222",
        color: "white",
        padding: "15px",
        alignItems: "center"
    },
    right: {
        display: "flex",
        gap: "15px",
        alignItems: "center"
    },
    cart: {
        fontSize: "22px",
        cursor: "pointer",
        padding: "4px 8px",
        background: "#444",
        borderRadius: "5px"
    },
    btnLogout: {
        background: "red",
        color: "white",
        border: "none",
        padding: "5px 10px",
        borderRadius: "5px"
    }
};
