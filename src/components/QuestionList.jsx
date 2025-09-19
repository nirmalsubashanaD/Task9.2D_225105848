import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  Chip,
  Toolbar,
  Paper,
  CircularProgress,
  TextField,
} from "@mui/material";
import { ExpandMore, Delete } from "@mui/icons-material";
import { db } from "./firebase1";
import { collection, onSnapshot, deleteDoc, doc, query } from "firebase/firestore";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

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

const QuestionList = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  // filter states
  const [filterTitle, setFilterTitle] = useState("");
  const [filterTag, setFilterTag] = useState("");
  const [filterDate, setFilterDate] = useState("");

  useEffect(() => {
    const q = query(collection(db, "questions"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setQuestions(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "questions", id));
    } catch (err) {
      console.error("Failed to delete question:", err);
    }
  };

  // filtering logic
  const filteredQuestions = questions.filter((q) => {
    const matchTitle = filterTitle
      ? q.title?.toLowerCase().includes(filterTitle.toLowerCase())
      : true;

    const matchTag = filterTag
      ? q.tags?.some((t) => t.toLowerCase().includes(filterTag.toLowerCase()))
      : true;

    const matchDate = filterDate
      ? q.createdAt?.toDate?.().toISOString().slice(0, 10) === filterDate
      : true;

    return matchTitle && matchTag && matchDate;
  });

  return (
    <Box>
      {/* 🔎 Filter Section */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 3, boxShadow: 2 }}>
        <Toolbar
          sx={{ flexDirection: "column", alignItems: "flex-start", gap: 2 }}
        >
          <Typography variant="h6">Filter Questions</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Filter by Title"
                value={filterTitle}
                onChange={(e) => setFilterTitle(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Filter by Tag"
                value={filterTag}
                onChange={(e) => setFilterTag(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="date"
                label="Filter by Date"
                InputLabelProps={{ shrink: true }}
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
              />
            </Grid>
          </Grid>
        </Toolbar>
      </Paper>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredQuestions.map((q) => (
            <Grid item xs={12} md={6} key={q.id}>
              <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                      {q.title}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <CardContent>
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={mdComponents}
                      >
                        {q.details}
                      </ReactMarkdown>
                      <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
                        {q.tags?.map((tag, idx) => (
                          <Chip key={idx} label={tag} size="small" />
                        ))}
                      </Box>
                      <Typography variant="caption" color="text.secondary">
                        {q.createdAt?.toDate
                          ? q.createdAt.toDate().toLocaleString()
                          : "Saving..."}
                      </Typography>
                    </CardContent>
                  </AccordionDetails>
                </Accordion>
                <CardActions sx={{ justifyContent: "flex-end" }}>
                  <IconButton onClick={() => handleDelete(q.id)} color="error">
                    <Delete />
                  </IconButton>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {!loading && filteredQuestions.length === 0 && (
        <Typography
          variant="body2"
          color="text.secondary"
          align="center"
          sx={{ mt: 3 }}
        >
          No questions found.
        </Typography>
      )}
    </Box>
  );
};

export default QuestionList;
