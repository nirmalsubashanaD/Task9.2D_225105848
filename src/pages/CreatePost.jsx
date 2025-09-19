// // src/pages/CreatePost.jsx
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { db } from "../lib/firebase";
// import { collection, addDoc, serverTimestamp } from "firebase/firestore";
// import { useAuth } from "../context/AuthContext";
// import { Container, Typography } from "@mui/material";
// import PostEditor from "../components/PostEditor";

// export default function CreatePost() {
//   const navigate = useNavigate();
//   const { user } = useAuth();

//   const handleSave = async ({ title, content }) => {
//     if (!title.trim()) {
//       alert("Title is required");
//       return;
//     }
//     try {
//       await addDoc(collection(db, "posts"), {
//         title,
//         content,
//         uid: user?.uid,
//         author: user?.email || "Anonymous",
//         createdAt: serverTimestamp(),
//       });
//       navigate("/post");
//     } catch (err) {
//       console.error("Error saving post:", err);
//       alert("Failed to save post");
//     }
//   };

//   return (
//     <Container maxWidth="lg">
//       <Typography variant="h4" sx={{ my: 2 }}>
//         Create New Post
//       </Typography>
//       <PostEditor onSave={handleSave} />
//     </Container>
//   );
// }
