// // src/pages/PostList.jsx
// import React, { useEffect, useState } from "react";
// import { db } from "../lib/firebase";
// import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
// import {
//   Container,
//   Typography,
//   Card,
//   CardContent,
//   Button,
//   Box,
// } from "@mui/material";
// import { Link } from "react-router-dom";
// import ReactMarkdown from "react-markdown";
// import remarkGfm from "remark-gfm";
// import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
// import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

// const mdComponents = {
//   code({ node, inline, className, children, ...props }) {
//     const match = /language-(\w+)/.exec(className || "");
//     return !inline && match ? (
//       <SyntaxHighlighter
//         style={atomDark}
//         language={match[1]}
//         PreTag="div"
//         {...props}
//       >
//         {String(children).replace(/\n$/, "")}
//       </SyntaxHighlighter>
//     ) : (
//       <code className={className} {...props}>
//         {children}
//       </code>
//     );
//   },
// };

// export default function PostList() {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
//     const unsub = onSnapshot(q, (snap) => {
//       setPosts(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
//     });
//     return () => unsub();
//   }, []);

//   return (
//     <Container maxWidth="md" sx={{ py: 4 }}>
//       <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
//         <Typography variant="h4">Posts</Typography>
//         <Button component={Link} to="/post/create" variant="contained">
//           New Post
//         </Button>
//       </Box>

//       {posts.map((p) => (
//         <Card key={p.id} sx={{ mb: 2 }}>
//           <CardContent>
//             <Typography variant="h6">{p.title}</Typography>
//             <Typography variant="caption" display="block" gutterBottom>
//               by {p.author || "Anonymous"}
//             </Typography>
//             <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
//               {p.content}
//             </ReactMarkdown>
//           </CardContent>
//         </Card>
//       ))}
//     </Container>
//   );
// }
