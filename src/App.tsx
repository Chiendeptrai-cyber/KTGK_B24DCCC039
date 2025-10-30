import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { MOCK_POSTS } from './data/mockPosts';
import { Post } from './types';
import Navbar from './components/Navbar/Navbar';
import PostList from './pages/PostList/PostList';
import PostDetail from './pages/PostDetail/PostDetail';
import CreatePost from './pages/CreatePost/CreatePost';
import EditPost from './pages/EditPost/EditPost';

function App() {
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const navigate = useNavigate();


//crud logic 

  const handleCreatePost = (newPostData: Omit<Post, 'id' | 'createdAt'>) => {
    const newPost: Post = {
      ...newPostData,
      id: Date.now().toString(), 
      createdAt: new Date().toISOString(),
    };
    setPosts([newPost, ...posts]);
    alert('Đăng bài thành công!');
    navigate('/');
  };


  const handleUpdatePost = (updatedPost: Post) => {
    setPosts(
      posts.map((post) => (post.id === updatedPost.id ? updatedPost : post))
    );
    alert('Cập nhật thành công!');
    navigate(`/posts/${updatedPost.id}`);
  };


  const handleDeletePost = (id: string) => {
    
    setPosts(posts.filter((post) => post.id !== id));
  };

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<PostList posts={posts} onDelete={handleDeletePost} />}
          />
          <Route
            path="/posts"
            element={<PostList posts={posts} onDelete={handleDeletePost} />}
          />
          <Route
            path="/posts/:id"
            element={<PostDetail posts={posts} onDelete={handleDeletePost} />}
          />
          <Route
            path="/create"
            element={<CreatePost onSubmit={handleCreatePost} />}
          />
          <Route
            path="/posts/edit/:id"
            element={<EditPost posts={posts} onSubmit={handleUpdatePost} />}
          />
          <Route path="*" element={<h2>404 - Trang không tồn tại</h2>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;