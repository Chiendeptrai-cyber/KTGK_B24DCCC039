import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../../types';
import PostCard from '../../components/PostCard/PostCard';
import './PostList.css';

interface PostListProps {
  posts: Post[];
  onDelete: (id: string) => void;
}

const PostList = ({ posts, onDelete }: PostListProps) => {
  const [filter, setFilter] = useState('');

  const filteredPosts = useMemo(() => {
    return posts.filter((post) =>
      post.title.toLowerCase().includes(filter.toLowerCase())
    );
  }, [posts, filter]);

  return (
    <div className="post-list-page">
      <div className="list-header">
        <div className="header-info">
          <h2>Tất cả bài viết</h2>
          <span className="post-count">
            Tổng số: {filteredPosts.length} bài viết
          </span>
        </div>
        <div className="header-actions">
          <input
            type="text"
            placeholder="Tìm kiếm theo tiêu đề..."
            className="filter-input"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <Link to="/create" className="btn btn-primary">
            Viết bài mới
          </Link>
        </div>
      </div>

      <div className="post-grid">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} onDelete={onDelete} />
          ))
        ) : (
          <p>Không tìm thấy bài viết nào.</p>
        )}
      </div>
    </div>
  );
};

export default PostList;