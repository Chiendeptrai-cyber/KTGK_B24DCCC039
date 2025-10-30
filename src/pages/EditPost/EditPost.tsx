import { useParams } from 'react-router-dom';
import PostForm from '../../components/PostForm/PostForm';
import { Post } from '../../types';

interface EditPostProps {
  posts: Post[];
  onSubmit: (data: Post) => void;
}

const EditPost = ({ posts, onSubmit }: EditPostProps) => {
  const { id } = useParams<{ id: string }>();
  const postToEdit = posts.find((post) => post.id === id);

  if (!postToEdit) {
    return <h2>Không tìm thấy bài viết!</h2>;
  }

return (
    <PostForm
        initialData={postToEdit}
        onSubmit={(data: Post | Record<string, any>) => {
            // ensure we always call the parent with a full Post (merge form data into the existing post)
            const payload: Post = {
                ...postToEdit,
                ...(data as Partial<Post>),
            };
            onSubmit(payload);
        }}
    />
);
};

export default EditPost;