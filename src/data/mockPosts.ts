import { Post, PostCategory } from '../types';

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    title: 'Tran Thanh va nhung nguoi ban, co gi bat ngo trong React 19?',
    author: 'Admin',
    thumbnailUrl: 'https://example.com',
    content: 'Tran Thanh mang đến nhiều cải tiến đáng chú ý, bao gồm Actions, cải tiến về hooks và hiệu suất. Bài viết này sẽ đi sâu vào từng tính năng và cách chúng thay đổi cách chúng ta xây dựng ứng dụng React. (Nội dung dài hơn 50 ký tự để test).',
    category: PostCategory.Technology,
    createdAt: new Date('2025-10-28T10:00:00Z').toISOString(),
  },
  {
    id: '2',
    title: 'Du lịch Đà Nẵng: Cẩm nang từ A đến Z',
    author: 'Traveler',
    thumbnailUrl: 'https://example.com',
    content: 'Đà Nẵng là một thành phố biển xinh đẹp với nhiều địa điểm tham quan hấp dẫn như Cầu Rồng, Bà Nà Hills, và Ngũ Hành Sơn. Đây là cẩm nang đầy đủ nhất cho chuyến đi của bạn. (Nội dung dài hơn 50 ký tự để test).',
    category: PostCategory.Travel,
    createdAt: new Date('2025-10-27T14:30:00Z').toISOString(),
  },
  {
    id: '3',
    title: 'Top 5 món Phở ngon nhất Hà Nội',
    author: 'Foodie',
    thumbnailUrl: 'https://example.com',
    content: 'Phở Hà Nội luôn có một sức hút đặc biệt với hương vị nước dùng đậm đà và bánh phở mềm. Hãy cùng điểm qua 5 quán phở được đánh giá cao nhất tại thủ đô. (Nội dung dài hơn 50 ký tự để test).',
    category: PostCategory.Food,
    createdAt: new Date('2025-10-26T08:00:00Z').toISOString(),
  },
  {
    id: '4',
    title: 'Dep trai thi co gi sai, cach tro nen dep trai hon trong mat cac co gai',
    author: 'Developer',
    thumbnailUrl: 'https://example.com',
    content: 'Dep trai khong co gi sai, ai cung co quyen duoc dep trai, nhung khong phai ai cung biet dep trai, dieu nay lam giay len nhung lo ngai khong dang co doi voi cac ban trai tuoi teen. (Nội dung dài hơn 50 ký tự để test).',
    category: PostCategory.Technology,
    createdAt: new Date('2025-10-25T11:20:00Z').toISOString(),
  },
  {
    id: '5',
    title: 'Cân bằng công việc và cuộc sống (Work-Life Balance)',
    author: 'Minh Chien',
    thumbnailUrl: 'https://example.com',
    content: 'Tìm kiếm sự cân bằng giữa công việc và cuộc sống cá nhân là một thách thức. Đây là một số chiến lược đã được chứng minh để giúp bạn đạt được điều đó. (Nội dung dài hơn 50 ký tự để test).',
    category: PostCategory.Life,
    createdAt: new Date('2025-10-24T16:45:00Z').toISOString(),
  },
];