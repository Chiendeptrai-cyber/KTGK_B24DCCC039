import { Link } from 'react-router-dom';
import { Post } from '../../types';
import './PostCard.css';

interface PostCardProps {
  post: Post;
  onDelete: (id: string) => void;
}

const PostCard = ({ post, onDelete }: PostCardProps) => {
  const shortDescription =
    post.content.substring(0, 100) + (post.content.length > 100 ? '...' : '');

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault(); 
    e.stopPropagation();
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id);
    }
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('vi-VN');
  };

  return (
    <div className="post-card">
      <img
        src={post.thumbnailUrl || 'https://via.placeholder.com/300x200?text=No+Image'}
        alt={post.title}
        className="card-thumbnail"
      />
      <div className="card-content">
        <h3 className="card-title">{post.title}</h3>
        <p className="card-meta">
          Bởi <strong>{post.author}</strong> vào {formatDate(post.createdAt)}
        </p>
        <p className="card-description">{shortDescription}</p>
        <div className="card-actions">
          <Link to={`/posts/${post.id}`} className="card-button read-more">
            Đọc thêm
          </Link>
          <button onClick={handleDeleteClick} className="card-button delete">
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;