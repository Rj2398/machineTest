import React from "react";
// import AddToCart from "./AddToCart";
import TodoApp from "./Todo";
import SpeachRecoding from "./SpeachRecoding";

function App() {
  return <SpeachRecoding />;
}

export default App;

// import "./App.css";
// import { useState, useEffect } from "react";
// import axios from "axios";

// function App() {
//   const LIMIT = 10;
//   const [allData, setAllData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [query, setQuery] = useState("");
//   const [page, setPage] = useState(1);
//   const [search, setSearch] = useState("");
//   const [hasMore, setHasMore] = useState(true);

//   // Debounce search input
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setQuery(search.trim());
//       setPage(1);
//       setHasMore(true);
//     }, 300);

//     return () => clearTimeout(timer);
//   }, [search]);

//   // Fetch posts on page or query change
//   useEffect(() => {
//     const fetchPosts = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(
//           `https://jsonplaceholder.typicode.com/posts?q=${query}&_page=${page}&_limit=${LIMIT}`
//         );

//         const newPosts = response.data || [];
//         setHasMore(newPosts.length === LIMIT);

//         setAllData((prev) => {
//           if (page === 1) return newPosts;
//           const combined = [...prev, ...newPosts];
//           return Array.from(
//             new Map(combined.map((item) => [item.id, item])).values()
//           );
//         });
//       } catch (error) {
//         console.log(error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPosts();
//   }, [page, query]);

//   // Infinite scroll listener
//   useEffect(() => {
//     const handleScroll = () => {
//       const totalHeight = document.documentElement.scrollHeight;
//       const currentScroll = window.innerHeight + window.scrollY;

//       if (currentScroll >= totalHeight - 100 && !loading && hasMore) {
//         setPage((prev) => prev + 1);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [loading, hasMore]);

//   return (
//     <div
//       style={{
//         padding: "20px",
//         maxWidth: "600px",
//         margin: "0 auto",
//         fontFamily: "sans-serif",
//       }}
//     >
//       <h2>Posts Infinite Scroll (Page: {page})</h2>

//       <input
//         type="text"
//         placeholder="Search posts..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         style={{
//           width: "100%",
//           padding: "10px 12px",
//           marginBottom: "16px",
//           borderRadius: "6px",
//           border: "1px solid #ccc",
//           fontSize: "16px",
//           boxSizing: "border-box",
//         }}
//       />

//       {allData.length === 0 && !loading && (
//         <p style={{ textAlign: "center", color: "#666" }}>No posts found.</p>
//       )}

//       {allData.map((item) => (
//         <div
//           key={item.id}
//           style={{
//             padding: "16px",
//             marginBottom: "12px",
//             background: "#f3f4f6",
//             borderRadius: "8px",
//             border: "1px solid #ddd",
//           }}
//         >
//           <h3 style={{ margin: "0 0 8px 0" }}>
//             #{item.id} {item.title}
//           </h3>
//           <p style={{ margin: 0, color: "#555" }}>{item.body}</p>
//         </div>
//       ))}

//       {loading && (
//         <div
//           style={{
//             padding: "20px",
//             textAlign: "center",
//             fontWeight: "bold",
//             color: "#2563eb",
//           }}
//         >
//           Loading more posts...
//         </div>
//       )}

//       {!hasMore && allData.length > 0 && (
//         <p style={{ textAlign: "center", color: "#888", marginTop: "16px" }}>
//           You have reached the end!
//         </p>
//       )}
//     </div>
//   );
// }

// export default App;
