import React, { useEffect, useState } from "react";
import { db } from "./firebase1";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { Card, CardContent, Typography, Box } from "@mui/material";

const ArticleList = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchArticles = async () => {
      const q = query(collection(db, "articles"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setArticles(data);
    };

    fetchArticles();
  }, []);

  return (
    <Box mt={4}>
      {articles.map((article) => (
        <Card key={article.id} sx={{ mb: 3, p: 2 }}>
          {article.image && (
            <img
              src={article.image} // Base64 string works directly
              alt={article.title}
              style={{ maxWidth: "100%", borderRadius: "10px", marginBottom: "10px" }}
            />
          )}
          <CardContent>
            <Typography variant="h6">{article.title}</Typography>
            <Typography variant="subtitle2" color="text.secondary">
              {article.abstract}
            </Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              {article.content}
            </Typography>
            {article.tags && (
              <Typography variant="caption" color="primary" sx={{ mt: 1, display: "block" }}>
                Tags: {article.tags.join(", ")}
              </Typography>
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default ArticleList;
