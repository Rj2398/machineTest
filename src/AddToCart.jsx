// import { useState } from "react";

// const PRODUCTS = [
//   {
//     id: 1,
//     name: "Wireless Mechanical Keyboard",
//     price: 3499,
//     category: "Electronics",
//   },
//   {
//     id: 2,
//     name: "Ergonomic Wireless Mouse",
//     price: 1499,
//     category: "Electronics",
//   },
//   { id: 3, name: "USB-C Multiport Hub", price: 2199, category: "Accessories" },
//   { id: 4, name: "27-inch 4K IPS Monitor", price: 24999, category: "Monitors" },
//   {
//     id: 5,
//     name: "Noise Cancelling Headphones",
//     price: 6999,
//     category: "Audio",
//   },
// ];

// export default function AddToCart() {
//   const [cart, setCart] = useState([]);

//   // Add item or increment quantity if already exists
//   const handleAddToCart = (product) => {
//     const existingItem = cart.find((item) => item.id === product.id);

//     if (existingItem) {
//       setCart(
//         cart.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         )
//       );
//     } else {
//       setCart([...cart, { ...product, quantity: 1 }]);
//     }
//   };

//   // Increment quantity
//   const handleIncrement = (productId) => {
//     setCart(
//       cart.map((item) =>
//         item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
//       )
//     );
//   };

//   // Decrement quantity (removes item if quantity reaches 0)
//   const handleDecrement = (productId) => {
//     setCart(
//       cart
//         .map((item) =>
//           item.id === productId
//             ? { ...item, quantity: item.quantity - 1 }
//             : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   };

//   // Remove specific item
//   const handleRemoveItem = (productId) => {
//     setCart(cart.filter((item) => item.id !== productId));
//   };

//   // Clear entire cart
//   const handleClearCart = () => {
//     setCart([]);
//   };

//   // Derived totals
//   const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
//   const totalPrice = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <div style={styles.container}>
//       <header style={styles.header}>
//         <h2 style={{ margin: 0 }}>Tech Store</h2>
//         <div style={styles.cartBadge}>
//           Cart: <strong>{totalItems}</strong>{" "}
//           {totalItems === 1 ? "item" : "items"}
//         </div>
//       </header>

//       <div style={styles.mainGrid}>
//         {/* Left: Product List */}
//         <section>
//           <h3>Products</h3>
//           <div style={styles.productList}>
//             {PRODUCTS.map((product) => {
//               const itemInCart = cart.find((item) => item.id === product.id);
//               return (
//                 <div key={product.id} style={styles.card}>
//                   <div>
//                     <span style={styles.category}>{product.category}</span>
//                     <h4 style={{ margin: "4px 0" }}>{product.name}</h4>
//                     <p style={styles.price}>
//                       ₹{product.price.toLocaleString("en-IN")}
//                     </p>
//                   </div>

//                   {itemInCart ? (
//                     <div style={styles.qtyControl}>
//                       <button
//                         style={styles.qtyBtn}
//                         onClick={() => handleDecrement(product.id)}
//                       >
//                         -
//                       </button>
//                       <span style={styles.qtyText}>{itemInCart.quantity}</span>
//                       <button
//                         style={styles.qtyBtn}
//                         onClick={() => handleIncrement(product.id)}
//                       >
//                         +
//                       </button>
//                     </div>
//                   ) : (
//                     <button
//                       style={styles.addBtn}
//                       onClick={() => handleAddToCart(product)}
//                     >
//                       Add to Cart
//                     </button>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </section>

//         {/* Right: Cart Summary */}
//         <aside style={styles.cartBox}>
//           <div style={styles.cartHeader}>
//             <h3 style={{ margin: 0 }}>Your Cart ({totalItems})</h3>
//             {cart.length > 0 && (
//               <button style={styles.clearBtn} onClick={handleClearCart}>
//                 Clear All
//               </button>
//             )}
//           </div>

//           {cart.length === 0 ? (
//             <p
//               style={{
//                 color: "#6b7280",
//                 textAlign: "center",
//                 padding: "30px 0",
//               }}
//             >
//               Your cart is empty. Add some products!
//             </p>
//           ) : (
//             <>
//               <div style={styles.cartItems}>
//                 {cart.map((item) => (
//                   <div key={item.id} style={styles.cartItem}>
//                     <div style={{ flex: 1 }}>
//                       <div style={{ fontWeight: "600" }}>{item.name}</div>
//                       <div style={{ fontSize: "13px", color: "#4b5563" }}>
//                         ₹{item.price.toLocaleString("en-IN")} × {item.quantity}{" "}
//                         ={" "}
//                         <strong>
//                           ₹
//                           {(item.price * item.quantity).toLocaleString("en-IN")}
//                         </strong>
//                       </div>
//                     </div>

//                     <div style={styles.qtyControl}>
//                       <button
//                         style={styles.smallBtn}
//                         onClick={() => handleDecrement(item.id)}
//                       >
//                         -
//                       </button>
//                       <span style={{ minWidth: "20px", textAlign: "center" }}>
//                         {item.quantity}
//                       </span>
//                       <button
//                         style={styles.smallBtn}
//                         onClick={() => handleIncrement(item.id)}
//                       >
//                         +
//                       </button>
//                       <button
//                         style={styles.removeBtn}
//                         onClick={() => handleRemoveItem(item.id)}
//                         title="Remove item"
//                       >
//                         ✕
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div style={styles.totalRow}>
//                 <span>Total Payable:</span>
//                 <span style={{ fontSize: "20px", fontWeight: "bold" }}>
//                   ₹{totalPrice.toLocaleString("en-IN")}
//                 </span>
//               </div>
//             </>
//           )}
//         </aside>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     maxWidth: "1000px",
//     margin: "0 auto",
//     padding: "20px",
//     fontFamily: "sans-serif",
//   },
//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingBottom: "16px",
//     borderBottom: "1px solid #e5e7eb",
//     marginBottom: "20px",
//   },
//   cartBadge: {
//     background: "#111827",
//     color: "#fff",
//     padding: "8px 14px",
//     borderRadius: "20px",
//     fontSize: "14px",
//   },
//   mainGrid: {
//     display: "grid",
//     gridTemplateColumns: "1.4fr 1fr",
//     gap: "24px",
//     alignItems: "start",
//   },
//   productList: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "12px",
//   },
//   card: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "16px",
//     border: "1px solid #e5e7eb",
//     borderRadius: "8px",
//     background: "#fff",
//   },
//   category: {
//     fontSize: "12px",
//     color: "#6b7280",
//     textTransform: "uppercase",
//   },
//   price: {
//     margin: "4px 0 0 0",
//     fontWeight: "bold",
//     color: "#111827",
//   },
//   addBtn: {
//     background: "#2563eb",
//     color: "#fff",
//     border: "none",
//     padding: "8px 16px",
//     borderRadius: "6px",
//     cursor: "pointer",
//     fontWeight: "600",
//   },
//   qtyControl: {
//     display: "flex",
//     alignItems: "center",
//     gap: "8px",
//   },
//   qtyBtn: {
//     width: "30px",
//     height: "30px",
//     border: "1px solid #d1d5db",
//     background: "#f9fafb",
//     borderRadius: "6px",
//     cursor: "pointer",
//     fontWeight: "bold",
//   },
//   qtyText: {
//     minWidth: "20px",
//     textAlign: "center",
//     fontWeight: "600",
//   },
//   cartBox: {
//     background: "#f9fafb",
//     padding: "20px",
//     borderRadius: "10px",
//     border: "1px solid #e5e7eb",
//   },
//   cartHeader: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: "16px",
//   },
//   clearBtn: {
//     background: "transparent",
//     border: "1px solid #ef4444",
//     color: "#ef4444",
//     padding: "4px 10px",
//     borderRadius: "4px",
//     cursor: "pointer",
//     fontSize: "12px",
//   },
//   cartItems: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "12px",
//     marginBottom: "16px",
//   },
//   cartItem: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     background: "#fff",
//     padding: "10px 12px",
//     borderRadius: "6px",
//     border: "1px solid #e5e7eb",
//     gap: "10px",
//   },
//   smallBtn: {
//     width: "24px",
//     height: "24px",
//     border: "1px solid #d1d5db",
//     background: "#f3f4f6",
//     borderRadius: "4px",
//     cursor: "pointer",
//   },
//   removeBtn: {
//     marginLeft: "4px",
//     background: "#fee2e2",
//     color: "#dc2626",
//     border: "none",
//     width: "24px",
//     height: "24px",
//     borderRadius: "4px",
//     cursor: "pointer",
//     fontSize: "12px",
//   },
//   totalRow: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingTop: "14px",
//     borderTop: "2px solid #e5e7eb",
//   },
// };
