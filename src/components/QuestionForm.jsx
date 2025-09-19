// import React, { useState } from "react";
// import {
//   TextField,
//   Button,
//   Box,
//   Typography,
//   Paper,
//   Stack,
//   Chip,
// } from "@mui/material";
// import { db } from "./firebase1";
// import { collection, addDoc, serverTimestamp } from "firebase/firestore";

// const QuestionForm = () => {
//   const [title, setTitle] = useState("");
//   const [details, setDetails] = useState("");
//   const [tags, setTags] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [tagList, setTagList] = useState([]);

//   // Handle adding tags
//   const handleTagsChange = (e) => {
//     setTags(e.target.value);
//     const splitTags = e.target.value
//       .split(",")
//       .map((t) => t.trim())
//       .filter((t) => t.length > 0)
//       .slice(0, 3); // limit to 3 tags
//     setTagList(splitTags);
//   };

//   const handlePost = async () => {
//     if (!title || !details) {
//       alert("Please fill all required fields");
//       return;
//     }

//     setLoading(true);

//     try {
//       await addDoc(collection(db, "questions"), {
//         title,
//         details,
//         tags: tagList,
//         createdAt: serverTimestamp(),
//       });

//       alert("Question posted successfully!");

//       // Reset form
//       setTitle("");
//       setDetails("");
//       setTags("");
//       setTagList([]);
//     } catch (error) {
//       console.error("Error posting question:", error);
//       alert("Failed to post question. Try again.");
//     }

//     setLoading(false);
//   };

//   return (
//     <Paper sx={{ p: 3, mb: 4, borderRadius: 3, boxShadow: 3 }}>
//       <Typography variant="h5" gutterBottom fontWeight="bold">
//         Ask a Question
//       </Typography>

//       <TextField
//         fullWidth
//         label="Title"
//         variant="outlined"
//         margin="normal"
//         placeholder="Start your question with how, what, why, etc."
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />

//       <TextField
//         fullWidth
//         label="Describe Your Problem"
//         variant="outlined"
//         multiline
//         rows={4}
//         margin="normal"
//         placeholder="Explain your question clearly so others can help."
//         value={details}
//         onChange={(e) => setDetails(e.target.value)}
//       />

//       <TextField
//         fullWidth
//         label="Tags (up to 3, separated by commas)"
//         variant="outlined"
//         margin="normal"
//         placeholder="e.g., React, Java, Database"
//         value={tags}
//         onChange={handleTagsChange}
//       />

//       {tagList.length > 0 && (
//         <Stack direction="row" spacing={1} mt={1} mb={2}>
//           {tagList.map((tag, idx) => (
//             <Chip key={idx} label={tag} color="primary" size="small" />
//           ))}
//         </Stack>
//       )}

//       <Box display="flex" justifyContent="flex-end">
//         <Button
//           variant="contained"
//           color="primary"
//           onClick={handlePost}
//           sx={{ mt: 2, borderRadius: "30px", px: 4 }}
//           disabled={loading}
//         >
//           {loading ? "Posting..." : "Post Question"}
//         </Button>
//       </Box>
//     </Paper>
//   );
// };

// export default QuestionForm;

// src/components/QuestionForm.jsx
import React, { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  Stack,
  Chip,
} from "@mui/material";
import { db } from "./firebase1";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import CodeMirror from "@uiw/react-codemirror";
import { markdown } from "@codemirror/lang-markdown";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const QuestionForm = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false);
  const [tagList, setTagList] = useState([]);

  const handleTagsChange = (e) => {
    setTags(e.target.value);
    const splitTags = e.target.value
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
      .slice(0, 3);
    setTagList(splitTags);
  };

  const handlePost = async () => {
    if (!title || !details) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "questions"), {
        title,
        details,
        tags: tagList,
        createdAt: serverTimestamp(),
      });
      alert("Question posted successfully!");
      setTitle("");
      setDetails("");
      setTags("");
      setTagList([]);
    } catch (error) {
      console.error("Error posting question:", error);
      alert("Failed to post question.");
    }
    setLoading(false);
  };

  const mdComponents = {
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || "");
      return !inline && match ? (
        <SyntaxHighlighter
          style={atomDark}
          language={match[1]}
          PreTag="div"
          {...props}
        >
          {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>
      ) : (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },
  };

  return (
    <Paper sx={{ p: 3, mb: 4, borderRadius: 3, boxShadow: 3 }}>
      <Typography variant="h5" gutterBottom fontWeight="bold">
        Ask a Question
      </Typography>

      <TextField
        fullWidth
        label="Title"
        variant="outlined"
        margin="normal"
        placeholder="Start your question with how, what, why..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* CodeMirror instead of TextField for details */}
      <Typography variant="subtitle1" sx={{ mt: 2, mb: 1 }}>
        Describe Your Problem (Markdown + Code)
      </Typography>
      <CodeMirror
        value={details}
        height="200px"
        theme="dark"
        extensions={[markdown()]}
        onChange={(value) => setDetails(value)}
      />

      {/* Live Preview */}
      <Box
        sx={{
          p: 2,
          mt: 2,
          border: "1px solid #ddd",
          borderRadius: 1,
          minHeight: 100,
          bgcolor: "background.paper",
        }}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
          {details}
        </ReactMarkdown>
      </Box>

      <TextField
        fullWidth
        label="Tags (up to 3, separated by commas)"
        variant="outlined"
        margin="normal"
        value={tags}
        onChange={handleTagsChange}
      />

      {tagList.length > 0 && (
        <Stack direction="row" spacing={1} mt={1} mb={2}>
          {tagList.map((tag, idx) => (
            <Chip key={idx} label={tag} color="primary" size="small" />
          ))}
        </Stack>
      )}

      <Box display="flex" justifyContent="flex-end">
        <Button
          variant="contained"
          onClick={handlePost}
          disabled={loading}
          sx={{ mt: 2, borderRadius: "30px", px: 4 }}
        >
          {loading ? "Posting..." : "Post Question"}
        </Button>
      </Box>
    </Paper>
  );
};

export default QuestionForm;
