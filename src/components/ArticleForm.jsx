import React, { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Input,
} from "@mui/material";
import { db } from "./firebase1";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const ArticleForm = () => {
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [imageBase64, setImageBase64] = useState(""); // store Base64 string
  const [loading, setLoading] = useState(false);

  // Convert selected image to Base64
  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result); // result = Base64 string
      };
      reader.readAsDataURL(file);
    }
  };

  // Post article with image (Base64 stored in Firestore)
  const handlePost = async () => {
    if (!title || !abstract || !content) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, "articles"), {
        title,
        abstract,
        content,
        tags: tags.split(",").map((tag) => tag.trim()),
        image: imageBase64, // save Base64 string
        createdAt: serverTimestamp(),
      });

      alert("Article successfully posted!");
      // reset form
      setTitle("");
      setAbstract("");
      setContent("");
      setTags("");
      setImageBase64("");
    } catch (error) {
      console.error("Error adding article: ", error);
      alert("Failed to post article.");
    }

    setLoading(false);
  };

  return (
    <Box component="form" noValidate autoComplete="off">
      <Typography variant="h6" gutterBottom>
        What do you want to ask or share?
      </Typography>

      <TextField
        fullWidth
        label="Article Title"
        variant="outlined"
        margin="normal"
        placeholder="Enter a descriptive title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Image Upload Section */}
      <Box mt={2} mb={2}>
        <Typography variant="subtitle1" gutterBottom>
          Add an image:
        </Typography>
        <Input
          type="file"
          inputProps={{ accept: "image/*" }}
          onChange={handleImageChange}
        />
        {imageBase64 && (
          <Box mt={2}>
            <Typography variant="body2" color="success.main">
              Image ready to be saved!
            </Typography>
            <img
              src={imageBase64}
              alt="Preview"
              style={{ maxWidth: "200px", marginTop: "10px" }}
            />
          </Box>
        )}
      </Box>

      <TextField
        fullWidth
        label="Abstract"
        variant="outlined"
        multiline
        rows={2}
        margin="normal"
        placeholder="Enter a 1-paragraph abstract"
        value={abstract}
        onChange={(e) => setAbstract(e.target.value)}
      />

      <TextField
        fullWidth
        label="Article Text"
        variant="outlined"
        multiline
        rows={6}
        margin="normal"
        placeholder="Write your article content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <TextField
        fullWidth
        label="Tags"
        variant="outlined"
        margin="normal"
        placeholder="Add up to 3 tags, separated by commas (e.g., React, Java)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <Box display="flex" justifyContent="flex-end">
        <Button
          variant="contained"
          color="primary"
          onClick={handlePost}
          sx={{ mt: 2, borderRadius: "30px" }}
          disabled={loading}
        >
          {loading ? "Posting..." : "Post Article"}
        </Button>
      </Box>
    </Box>
  );
};

export default ArticleForm;
