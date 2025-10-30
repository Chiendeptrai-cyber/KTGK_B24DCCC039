import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Post, PostCategory } from '../../types';
import './PostForm.css';


type PostFormData = Omit<Post, 'id' | 'createdAt'>;

interface PostFormProps {
  
  onSubmit: (data: PostFormData | Post) => void;
  initialData?: Post;
}

interface FormErrors {
  title?: string;
  author?: string;
  content?: string;
}

const PostForm = ({ onSubmit, initialData }: PostFormProps) => {
  const [formData, setFormData] = useState<PostFormData>({
    title: '',
    author: '',
    thumbnailUrl: '',
    content: '',
    category: PostCategory.Technology,
    ...initialData,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const navigate = useNavigate();

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (formData.title.trim().length < 10) {
      newErrors.title = 'Tiêu đề phải có ít nhất 10 ký tự';
    }
    if (formData.author.trim().length < 3) {
      newErrors.author = 'Tên tác giả phải có ít nhất 3 ký tự';
    }
    if (formData.content.trim().length < 50) {
      newErrors.content = 'Nội dung phải có ít nhất 50 ký tự';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleCancel = () => {
    if (initialData) {
      navigate(`/posts/${initialData.id}`); 
    } else {
      navigate('/');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <h2>{initialData ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}</h2>

      <div className="form-group">
        <label htmlFor="title">Tiêu đề</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="author">Tác giả</label>
        <input
          type="text"
          id="author"
          name="author"
          value={formData.author}
          onChange={handleChange}
        />
        {errors.author && <span className="error-message">{errors.author}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="thumbnailUrl">URL Ảnh thumbnail (Tùy chọn)</label>
        <input
          type="text"
          id="thumbnailUrl"
          name="thumbnailUrl"
          value={formData.thumbnailUrl}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Thể loại</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          {Object.values(PostCategory).map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="content">Nội dung</label>
        <textarea
          id="content"
          name="content"
          rows={10}
          value={formData.content}
          onChange={handleChange}
        ></textarea>
        {errors.content && (
          <span className="error-message">{errors.content}</span>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {initialData ? 'Cập nhật' : 'Đăng bài'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleCancel}>
          Hủy
        </button>
      </div>
    </form>
  );
};

export default PostForm;