import PostForm from '../../components/PostForm/PostForm';
import { Post } from '../../types';

interface CreatePostProps {
  onSubmit: (data: Omit<Post, 'id' | 'createdAt'>) => void;
}

const CreatePost = ({ onSubmit }: CreatePostProps) => {
  return <PostForm onSubmit={onSubmit} />;
};

export default CreatePost;