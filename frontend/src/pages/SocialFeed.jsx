import { useState, useEffect } from 'react';
import { Card, Button, Form, Container, Row, Col } from 'react-bootstrap';
import api from '../api';
import './socialFeed.css';




function SocialFeed() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const role = localStorage.getItem('role');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await api.get('social/posts/');
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('content', content);
    if (image) formData.append('image', image);

    try {
      await api.post('social/posts/', formData);
      fetchPosts();
      setContent('');
      setImage(null);
    } catch (err) {
      alert('Failed to create post. Text required.');
    }
  };

  const handleLike = async (postId) => {
    try {
      await api.post(`social/posts/${postId}/like/`);
      fetchPosts();
    } catch (err) {
      alert('Failed to like post.');
    }
  };

  const handleComment = async (e, postId) => {
    e.preventDefault();
    const text = e.target.commentText.value;
    try {
      await api.post(`social/posts/${postId}/comment/`, { content: text });
      e.target.reset();
      fetchPosts();
    } catch (err) {
      alert('Failed to post comment.');
    }
  };

  const deletePost = async (postId) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await api.delete(`social/posts/${postId}/`);
        fetchPosts();
      } catch (err) {
        alert('Failed to delete post.');
      }
    }
  };

  return (
    <Container className="social-feed-container">
      <Row className="justify-content-md-center">
        <Col md={12} lg={10} xl={9}>
          <h3 className="mb-4 text-center social-title">Community Awareness Feed</h3>
          <Card className="p-4 post-create-card mb-5">
            <h5 className="mb-3 text-secondary">Share environmental awareness</h5>
            <Form onSubmit={handlePostSubmit}>
              <Form.Group className="mb-3">
                <Form.Control as="textarea" rows={3} placeholder="What's on your mind?..." value={content} onChange={(e) => setContent(e.target.value)} required style={{borderRadius: '10px'}} />
              </Form.Group>
              <Form.Group className="mb-3 d-flex align-items-center">
                <Form.Control type="file" size="sm" className="w-50 me-2" onChange={(e) => setImage(e.target.files[0])} />
                <Button variant="success" type="submit" className="ms-auto px-5 fw-bold" style={{borderRadius: '20px'}}>Post Activity</Button>
              </Form.Group>
            </Form>
          </Card>

          <Row>
            {posts.map((post) => (
              <Col md={6} key={post.id} className="mb-4">
                <Card className="post-card h-100">
                  <Card.Header className="post-header d-flex justify-content-between align-items-center">
                    <span className="fs-5 fw-bold">@{post.author_username}</span>
                    {role === 'ADMIN' && (
                       <Button variant="danger" size="sm" onClick={() => deletePost(post.id)}>Delete</Button>
                    )}
                  </Card.Header>
                  {post.image && <Card.Img variant="top" src={post.image.startsWith('http') ? post.image : `http://localhost:8000${post.image}`} className="img-fluid" style={{maxHeight:'250px', objectFit:'cover'}} />}
                  <Card.Body className="p-4 d-flex flex-column">
                    <Card.Text className="fs-5 flex-grow-1">{post.content}</Card.Text>
                    
                    <div className="d-flex align-items-center mb-3 mt-4 border-top pt-3">
                      <Button variant={post.is_liked ? 'success' : 'outline-secondary'} className="like-btn shadow-sm" onClick={() => handleLike(post.id)}>
                        {post.is_liked ? ' Liked' : ' Like'} <span className="ms-1 px-2 bg-light rounded-pill text-dark">{post.likes_count}</span>
                      </Button>
                    </div>
                    
                    <div className="comments-section mt-auto">
                      <h6 className="mb-3 text-muted">Comments</h6>
                      {post.comments && post.comments.length > 0 ? (
                        post.comments.map(c => (
                          <div key={c.id} className="comment-item mb-2" style={{lineHeight: '1.2'}}>
                            <strong className="comment-author">@{c.author_username}</strong> <span className="ms-1">{c.content}</span>
                          </div>
                        ))
                      ) : <p className="text-muted small fst-italic">No comments yet. Be the first!</p>}
                      
                      <Form onSubmit={(e) => handleComment(e, post.id)} className="d-flex mt-3 pt-2">
                        <Form.Control name="commentText" size="sm" placeholder="Write a comment..." className="me-2 rounded-pill px-3" required />
                        <Button type="submit" variant="success" size="sm" className="rounded-pill px-3 fw-bold">Send</Button>
                      </Form>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

        </Col>
      </Row>
    </Container>
  );
}

export default SocialFeed;
