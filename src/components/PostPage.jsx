import React, { useState } from 'react';
import PostTypeSelector from './PostTypeSelector';
import QuestionForm from './QuestionForm';
import ArticleForm from './ArticleForm';
import ArticleList from './ArticleList';
import QuestionList from './QuestionList';
import Header from './Header';

const PostPage = () => {
  const [postType, setPostType] = useState('');

  const pageWrapperStyle = {
    minHeight: '100vh',
    width: '100vw',
    backgroundColor: '#ffffff',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    color: '#333333',
    margin: '0',
    padding: '0',
    position: 'relative',
    left: '0',
    right: '0',
    top: '0'
  };

  const containerStyle = {
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 24px',
    backgroundColor: '#ffffff',
    boxSizing: 'border-box'
  };

  const titleStyle = {
    fontSize: '2.5rem',
    fontWeight: '600',
    lineHeight: '1.2',
    margin: '0 0 32px 0',
    color: '#1a1a1a',
    letterSpacing: '-0.02em',
    textAlign: 'center'
  };

  const dividerStyle = {
    height: '1px',
    backgroundColor: '#e1e5e9',
    border: 'none',
    margin: '40px 0',
    width: '100%'
  };

  const contentSectionStyle = {
    backgroundColor: '#f8f9fa',
    padding: '32px',
    borderRadius: '12px',
    border: '1px solid #e9ecef',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  return (
    <div style={pageWrapperStyle}>
      <Header />
      <div style={containerStyle}>
        <h1 style={titleStyle}>
          Create a New Post
        </h1>
        <PostTypeSelector postType={postType} setPostType={setPostType} />
        <hr style={dividerStyle} />
        <div style={contentSectionStyle}>
          {postType === 'question' && <QuestionForm />}
          {postType === 'article' && <ArticleForm />}
          {/* {postType === 'articleview' && <ArticleList />} */}
          {postType === 'questionlist' && <QuestionList />}
        </div>
      </div>
    </div>
  );
};

export default PostPage;