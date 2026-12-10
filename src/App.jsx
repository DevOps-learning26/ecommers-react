import { useState } from "react";
import Login from "./components/pages/Login";
import "./App.css";

function App() {
 const [showLogin, setShowLogin] = useState(false);

 const sampleProducts = [
  {
   id: 1,
   name: "Wireless Headphones",
   price: "₹2,499",
   category: "Electronics",
  },
  { id: 2, name: "Running Shoes", price: "₹1,899", category: "Footwear" },
  { id: 3, name: "Smart Watch", price: "₹3,299", category: "Accessories" },
 ];

 return (
  <div
   className="app-container"
   style={{ fontFamily: "sans-serif", padding: "20px" }}
  >
   {/* Navigation Header */}
   <header
    style={{
     display: "flex",
     justifyContent: "space-between",
     alignItems: "center",
     borderBottom: "1px solid #ddd",
     paddingBottom: "12px",
     marginBottom: "24px",
    }}
   >
    <h1 style={{ margin: 0 }}>E-Commerce Store</h1>
    <button
     onClick={() => setShowLogin(!showLogin)}
     style={{
      padding: "8px 16px",
      cursor: "pointer",
      backgroundColor: "#2563eb",
      color: "#fff",
      border: "none",
      borderRadius: "4px",
     }}
    >
     {showLogin ? "Back to Store" : "Login"}
    </button>
   </header>

   {/* Main Content Area */}
   <main>
    {showLogin ? (
     <Login />
    ) : (
     <section>
      <h2>Featured Products</h2>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
       {sampleProducts.map((product) => (
        <div
         key={product.id}
         style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px",
          width: "200px",
         }}
        >
         <span style={{ fontSize: "12px", color: "#666" }}>
          {product.category}
         </span>
         <h3 style={{ margin: "8px 0" }}>{product.name}</h3>
         <p style={{ fontWeight: "bold", margin: "4px 0 12px" }}>
          {product.price}
         </p>
         <button
          style={{
           padding: "6px 12px",
           cursor: "pointer",
           width: "100%",
          }}
         >
          Add to Cart
         </button>
        </div>
       ))}
      </div>
     </section>
    )}
   </main>
  </div>
 );
}

export default App;
