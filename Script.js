// CONNECT FRONTEND TO BACKEND (Port 5000)

const API_BASE = "http://localhost:5000";

// =====================
// FETCH PRODUCTS
// =====================
async function fetchProducts() {
    try {
        const res = await fetch(`${API_BASE}/api/products`);
        const products = await res.json();

        console.log("Products from backend:", products);

        const grid = document.getElementById("productsGrid");
        if (!grid) return;

        grid.innerHTML = products.map(p => `
            <div class="product-card" style="border:1px solid #ddd;padding:12px;margin:8px;border-radius:8px;">
                <img src="${p.image || ''}" style="width:100%;height:160px;object-fit:cover;">
                <h3>${p.name}</h3>
                <p>${p.description || ''}</p>
                <div>₱${p.price}</div>
                <button onclick='addToCart(${JSON.stringify(p)})'>Add to Cart</button>
            </div>
        `).join("");

    } catch (err) {
        console.error("Error fetching products:", err);
    }
}

// =====================
// ADD TO CART
// =====================
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}

// =====================
// SEND ORDER
// =====================
async function submitOrder() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    if (!cart.length) return alert("Cart is empty");

    const order = {
        items: cart,
        totalAmount: cart.reduce((sum, item) => sum + item.price, 0),
        paymentMethod: "Cash",
        customerName: "Guest",
        customerEmail: "guest@example.com"
    };

    const res = await fetch(`${API_BASE}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
    });

    const data = await res.json();
    alert("Order Sent: " + JSON.stringify(data));
    localStorage.removeItem("cart");
}

document.addEventListener("DOMContentLoaded", fetchProducts);
