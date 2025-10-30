export enum PostCategory {
  Technology = "Công nghệ",
  Travel = "Du lịch",
  Food = "Ẩm thực",
  Life = "Đời sống",
  Other = "Khác"
}

export interface Post {
  id: string;
  title: string;
  author: string;
  thumbnailUrl: string;
  content: string;
  category: PostCategory;
  createdAt: string; 
}