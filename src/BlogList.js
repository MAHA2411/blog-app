import React from 'react';

function BlogList({ posts, editPost, deletePost }) {
  return (
    <div className="list-card">
      <h2>Blog Posts</h2>
      {posts.length === 0 ? (
        <p>No posts yet. Create one above!</p>
      ) : (
        posts.map((post, index) => (
          <div key={index} className="blog-item">
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <button onClick={() => deletePost(index)}>Delete</button>
            <button
              onClick={() => {
                const updatedTitle = prompt('Edit Title:', post.title);
                const updatedContent = prompt('Edit Content:', post.content);
                if (updatedTitle && updatedContent) {
                  editPost(index, {
                    title: updatedTitle,
                    content: updatedContent,
                  });
                }
              }}
            >
              Edit
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default BlogList;
