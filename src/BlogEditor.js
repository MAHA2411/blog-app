import React, { Component } from 'react';

class BlogEditor extends Component {
  constructor(props) {
    super(props);
    this.state = {
      title: '',
      content: ''
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { title, content } = this.state;
    if (title && content) {
      this.props.addPost({ title, content });
      this.setState({ title: '', content: '' });
    }
  };

  render() {
    return (
      <div className="editor-card">
        <h2>Create a Blog Post</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Post Title"
            value={this.state.title}
            onChange={this.handleChange}
          />
          <textarea
            name="content"
            placeholder="Write your content..."
            value={this.state.content}
            onChange={this.handleChange}
          ></textarea>
          <button type="submit">Add Post</button>
        </form>
      </div>
    );
  }
}

export default BlogEditor;
