import { useParams, Link, useNavigate } from 'react-router-dom';
import { Post } from '../../types';
import './PostDetail.css';

interface PostDetailProps {
  posts: Post[];
  onDelete: (id: string) => void;
}

const PostDetail = ({ posts, onDelete }: PostDetailProps) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return <h2>Không tìm thấy bài viết!</h2>;
  }

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id);
      navigate('/'); // Quay về trang chủ sau khi xóa
    }
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleString('vi-VN');
  };

  return (
    <article className="post-detail">
      <div className="detail-actions-top">
        <Link to="/" className="btn btn-secondary">
          &larr; Quay lại
        </Link>
        <div>
          <Link to={`/posts/edit/${post.id}`} className="btn btn-primary">
            Chỉnh sửa
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            Xóa bài viết
          </button>
        </div>
      </div>

      <h1 className="detail-title">{post.title}</h1>
      <p className="detail-meta">
        Bởi <strong>{post.author}</strong> | Ngày đăng: {formatDate(post.createdAt)}{' '}
        | Thể loại: <strong>{post.category}</strong>
      </p>

      <img
        src={post.thumbnailUrl || 'https://via.placeholder.com/800x400?text=No+Image'}
        alt={post.title}
        className="detail-thumbnail"
      />

      <div className="detail-content">
        
        {post.content.split('\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
};

export default PostDetail;