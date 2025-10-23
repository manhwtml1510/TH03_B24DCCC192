export type Category = "Công nghệ" | "Du lịch" | "Ẩm thực" | "Đời sống" | "Khác";

export interface Post {
  id: number;
  title: string;
  author: string;
  thumbnail: string;
  content: string;
  category: Category;
  date: string;
}
