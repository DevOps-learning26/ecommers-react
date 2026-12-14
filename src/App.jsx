import { useState } from "react";
import Login from "./components/pages/Login";
import "./App.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const sampleProducts = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹2,499",
      category: "Electronics",
      tag: "Best Seller",
      icon: "🎧",
      bgColor: "#EEF2FF",
    },
    {
      id: 2,
      name: "Running Shoes",
      price: "₹1,899",
      category: "Footwear",
      tag: "New Arrival",
      icon: "👟",
      bgColor: "#ECFDF5",
    },
    {
      id: 3,
      name: "Smart Watch",
      price: "₹3,299",
      category: "Accessories",
      tag: "Trending",
      icon: "⌚",
      bgColor: "#FEF3C7",
    },
  ];

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div style={styles.page}>
      {/* Sticky Navigation Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div
            style={styles.brand}
            onClick={() => setShowLogin(false)}
          >
            <span style={styles.logoMark}>🛍️</span>
            <h1 style={styles.brandName}>NovaStore</h1>
          </div>

          <div style={styles.navActions}>
            <div style={styles.cartBadge}>
              🛒 Cart <span style={styles.badgeCount}>{cartCount}</span>
            </div>
            <button
              onClick={() => setShowLogin(!showLogin)}
              style={styles.primaryBtn}
            >
              {showLogin ? "← Back to Store" : "Sign In"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={styles.main}>
        {showLogin ? (
          <div style={styles.loginWrapper}>
            <Login />
          </div>
        ) : (
          <>
            {/* Hero Banner */}
            <section style={styles.hero}>
              <span style={styles.heroEyebrow}>SUMMER COLLECTION 2026</span>
              <h2 style={styles.heroTitle}>Everyday essentials, elevated.</h2>
              <p style={styles.heroSubtitle}>
                Discover curated tech, footwear, and lifestyle gear designed for
                comfort and performance.
              </p>
            </section>

            {/* Product Section */}
            <section>
              <div style={styles.sectionHeader}>
                <h3 style={styles.sectionTitle}>Featured Products</h3>
                <span style={styles.itemCount}>
                  Showing {sampleProducts.length} items
                </span>
              </div>

              <div style={styles.grid}>
                {sampleProducts.map((product) => (
                  <div key={product.id} style={styles.card}>
                    {/* Product Visual Placeholder */}
                    <div
                      style={{
                        ...styles.imageBox,
                        backgroundColor: product.bgColor,
                      }}
                    >
                      <span style={styles.tag}>{product.tag}</span>
                      <span style={styles.productEmoji}>{product.icon}</span>
                    </div>

                    {/* Product Details */}
                    <div style={styles.cardBody}>
                      <span style={styles.category}>{product.category}</span>
                      <h4 style={styles.productName}>{product.name}</h4>
                      <div style={styles.cardFooter}>
                        <span style={styles.price}>{product.price}</span>
                        <button
                          onClick={handleAddToCart}
                          style={styles.addBtn}
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#F8FAFC",
    color: "#0F172A",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(8px)",
    borderBottom: "1px solid #E2E8F0",
  },
  headerContent: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "16px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
  },
  logoMark: {
    fontSize: "24px",
  },
  brandName: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "700",
    letterSpacing: "-0.5px",
    color: "#0F172A",
  },
  navActions: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  cartBadge: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#334155",
    backgroundColor: "#F1F5F9",
    padding: "8px 14px",
    borderRadius: "999px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  badgeCount: {
    backgroundColor: "#2563EB",
    color: "#FFFFFF",
    fontSize: "12px",
    padding: "2px 7px",
    borderRadius: "999px",
  },
  primaryBtn: {
    padding: "9px 18px",
    cursor: "pointer",
    backgroundColor: "#0F172A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
  },
  main: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "32px 24px 64px",
  },
  loginWrapper: {
    maxWidth: "420px",
    margin: "40px auto",
    backgroundColor: "#FFFFFF",
    padding: "32px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
    border: "1px solid #E2E8F0",
  },
  hero: {
    background: "linear-gradient(135deg, #1E293B 0%, #0F172A 100%)",
    color: "#FFFFFF",
    padding: "48px 40px",
    borderRadius: "20px",
    marginBottom: "40px",
  },
  heroEyebrow: {
    fontSize: "12px",
    fontWeight: "700",
    letterSpacing: "1.2px",
    color: "#60A5FA",
    textTransform: "uppercase",
  },
  heroTitle: {
    fontSize: "32px",
    fontWeight: "800",
    margin: "12px 0",
    letterSpacing: "-0.8px",
  },
  heroSubtitle: {
    fontSize: "16px",
    color: "#CBD5E1",
    maxWidth: "520px",
    margin: 0,
    lineHeight: "1.6",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: "20px",
  },
  sectionTitle: {
    fontSize: "22px",
    fontWeight: "700",
    margin: 0,
  },
  itemCount: {
    fontSize: "14px",
    color: "#64748B",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "24px",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: "16px",
    overflow: "hidden",
    border: "1px solid #E2E8F0",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.04)",
    display: "flex",
    flexDirection: "column",
  },
  imageBox: {
    height: "180px",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  tag: {
    position: "absolute",
    top: "12px",
    left: "12px",
    backgroundColor: "#FFFFFF",
    color: "#0F172A",
    fontSize: "11px",
    fontWeight: "700",
    padding: "4px 10px",
    borderRadius: "999px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  productEmoji: {
    fontSize: "64px",
  },
  cardBody: {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
  },
  category: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#64748B",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  productName: {
    fontSize: "18px",
    fontWeight: "700",
    margin: "6px 0 16px",
    color: "#0F172A",
  },
  cardFooter: {
    marginTop: "auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: "12px",
    borderTop: "1px solid #F1F5F9",
  },
  price: {
    fontSize: "18px",
    fontWeight: "800",
    color: "#0F172A",
  },
  addBtn: {
    padding: "8px 16px",
    backgroundColor: "#2563EB",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default App;
