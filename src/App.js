import React, { useState } from 'react';
import BlogEditor from './BlogEditor';
import BlogList from './BlogList';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);

  const addPost = (newPost) => {
    setPosts([...posts, newPost]);
  };

  const editPost = (index, updatedPost) => {
    const updatedPosts = [...posts];
    updatedPosts[index] = updatedPost;
    setPosts(updatedPosts);
  };

  const deletePost = (index) => {
    const updatedPosts = posts.filter((_, i) => i !== index);
    setPosts(updatedPosts);
  };

  return (
    <div className="app-container">
      <h1>📝 My Blog App</h1>
      <BlogEditor addPost={addPost} />
      <BlogList posts={posts} editPost={editPost} deletePost={deletePost} />
    </div>
  );
}

export default App;
