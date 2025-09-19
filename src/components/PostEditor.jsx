// // src/components/PostEditor.jsx
// import React, { useState } from "react";
// import CodeMirror from "@uiw/react-codemirror";
// import { markdown } from "@codemirror/lang-markdown";
// import ReactMarkdown from "react-markdown";
// import remarkGfm from "remark-gfm";
// import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
// import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
// import {
//   Box,
//   TextField,
//   Button,
//   Grid,
//   Typography,
// } from "@mui/material";

// export default function PostEditor({ onSave }) {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");

//   // ReactMarkdown custom renderer for code blocks
//   const mdComponents = {
//     code({ node, inline, className, children, ...props }) {
//       const match = /language-(\w+)/.exec(className || "");
//       return !inline && match ? (
//         <SyntaxHighlighter
//           style={atomDark}
//           language={match[1]}
//           PreTag="div"
//           {...props}
//         >
//           {String(children).replace(/\n$/, "")}
//         </SyntaxHighlighter>
//       ) : (
//         <code className={className} {...props}>
//           {children}
//         </code>
//       );
//     },
//   };

//   return (
//     <Box sx={{ p: 2 }}>
//       <TextField
//         label="Title"
//         fullWidth
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//         sx={{ mb: 2 }}
//       />

//       <Grid container spacing={2}>
//         {/* Editor */}
//         <Grid item xs={12} md={6}>
//           <Typography variant="subtitle1" gutterBottom>
//             Write (Markdown + Code)
//           </Typography>
//           <CodeMirror
//             value={content}
//             height="400px"
//             theme="dark"
//             extensions={[markdown()]}
//             onChange={(value) => setContent(value)}
//           />
//           <Box sx={{ mt: 2 }}>
//             <Button
//               variant="contained"
//               onClick={() => onSave({ title, content })}
//             >
//               Save Post
//             </Button>
//           </Box>
//         </Grid>

//         {/* Preview */}
//         <Grid item xs={12} md={6}>
//           <Typography variant="subtitle1" gutterBottom>
//             Live Preview
//           </Typography>
//           <Box
//             sx={{
//               p: 2,
//               border: "1px solid #ddd",
//               borderRadius: 1,
//               minHeight: 400,
//               bgcolor: "background.paper",
//               overflow: "auto",
//               color: "black"
//             }}
//           >
//             <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
//               {`# ${title}\n\n${content}`}
//             </ReactMarkdown>
//           </Box>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }
