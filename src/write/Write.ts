import { Post } from "../types/Post";

export const samplePosts: Post[] = [
  {
    id: 1,
    title: "Khám phá React Router DOM",
    author: "Nguyễn Minh",
    thumbnail: "https://200lab.io/blog/_next/image?url=https%3A%2F%2Fstatics.cdn.200lab.io%2F2024%2F10%2Freact-router-dom-la-gi-2.png&w=1080&q=75",
    content: `
React Router DOM là thư viện giúp điều hướng giữa các trang trong ứng dụng React mà không cần tải lại toàn bộ trang web. 
Nó giúp bạn xây dựng các ứng dụng **Single Page Application (SPA)** nhanh, mượt và thân thiện với người dùng.

Trong React Router DOM, bạn có thể sử dụng các thành phần như **BrowserRouter**, **Routes**, **Route**, và **Link** để định nghĩa đường dẫn và điều hướng giữa các component. 
Ví dụ, bạn có thể tạo các trang "Trang chủ", "Giới thiệu", "Liên hệ" mà không cần viết lại toàn bộ giao diện mỗi lần người dùng nhấn vào link.

Bên cạnh đó, hook **useNavigate()** giúp bạn điều hướng bằng code, trong khi **useParams()** cho phép lấy tham số từ URL, rất hữu ích khi xây dựng các trang chi tiết sản phẩm hoặc bài viết. 
Tổng thể, React Router DOM là công cụ không thể thiếu trong bất kỳ dự án React nào cần điều hướng động và trải nghiệm người dùng mượt mà.`,
    category: "Công nghệ",
    date: "2025-10-20",
  },
  {
    id: 2,
    title: "Ẩm thực miền Trung đặc sắc",
    author: "Trần Lan",
    thumbnail: "https://owa.bestprice.vn/images/articles/uploads/kham-pha-top-25-do-an-trung-quoc-noi-tieng-thom-ngon-kho-cuong-66c595bbb5253.png",
    content: `
Ẩm thực miền Trung Việt Nam mang trong mình hương vị mặn mà, cay nồng và đậm đà khó quên. 
Người miền Trung thường chế biến món ăn công phu, chú trọng đến hương vị và màu sắc, tạo nên nét riêng không lẫn với miền Bắc hay miền Nam.

Một số món nổi bật có thể kể đến như **mì Quảng**, **bún bò Huế**, **cao lầu Hội An**, **bánh bèo**, **bánh nậm**, và **chè Huế**. 
Đặc biệt, mỗi món ăn đều phản ánh sự tinh tế của người dân miền Trung – từ cách chọn nguyên liệu, pha chế nước chấm cho đến cách trình bày trên bàn ăn.

Không chỉ là bữa ăn, ẩm thực miền Trung còn là **một phần của văn hóa và tâm hồn người dân nơi đây** – giản dị, chân thành và luôn đậm tình.`,
    category: "Ẩm thực",
    date: "2025-10-18",
  },
  {
    id: 3,
    title: "Kinh nghiệm du lịch Đà Lạt",
    author: "Phạm Tuấn",
    thumbnail: "https://samtenhills.vn/wp-content/uploads/2024/01/top-20-cac-diem-du-lich-da-lat.jpg",
    content: `
Đà Lạt – thành phố ngàn hoa, là một trong những điểm đến được yêu thích nhất ở Việt Nam. 
Với khí hậu mát mẻ quanh năm, cảnh sắc nên thơ và con người thân thiện, nơi đây luôn hấp dẫn du khách trong và ngoài nước.

Khi du lịch Đà Lạt, bạn nên ghé qua **Hồ Xuân Hương**, **Thung lũng Tình Yêu**, **Đồi chè Cầu Đất**, và **vườn hoa thành phố**. 
Ngoài ra, các quán cà phê view đồi như Horizon, Mê Linh Coffee Garden hay Cổng Trời Bali Đà Lạt là nơi lý tưởng để chụp ảnh.

Về lưu trú, bạn có thể chọn **homestay ấm cúng**, **villa cổ điển** hoặc **resort cao cấp** tùy ngân sách. 
Đừng quên mang áo ấm vì buổi tối Đà Lạt khá lạnh, và nhớ thử **bánh tráng nướng**, **sữa đậu nành nóng**, cùng **khoai nướng than** – hương vị đặc trưng không thể bỏ qua.`,
    category: "Du lịch",
    date: "2025-10-15",
  },
  {
    id: 4,
    title: "Cách rèn luyện thói quen đọc sách mỗi ngày",
    author: "Nguyễn An",
    thumbnail: "https://kenh14cdn.com/203336854389633024/2021/1/3/photo-1-16096337476961612322578.jpg",
    content: `
Đọc sách không chỉ giúp bạn mở rộng kiến thức mà còn rèn luyện tư duy, khả năng tập trung và trí tưởng tượng. 
Tuy nhiên, trong cuộc sống bận rộn, việc duy trì thói quen đọc mỗi ngày không hề dễ dàng.

Bí quyết là **bắt đầu từ nhỏ** – chỉ cần 10 đến 15 phút mỗi ngày. Hãy chọn thể loại bạn yêu thích để tạo hứng thú, sau đó dần tăng thời gian đọc. 
Bạn cũng có thể tạo môi trường đọc dễ chịu: một góc nhỏ yên tĩnh, ánh sáng đủ và một cuốn sách hay sẽ giúp bạn cảm thấy thư giãn.

Một mẹo khác là **đặt mục tiêu cụ thể**, ví dụ: đọc 1 cuốn mỗi tháng. Việc ghi chú hoặc chia sẻ những gì bạn học được với bạn bè cũng giúp củng cố kiến thức. 
Thói quen đọc sách không hình thành trong ngày một ngày hai, nhưng khi đã thành nếp, nó sẽ trở thành “người bạn đồng hành” giúp bạn phát triển bền vững.`,
    category: "Đời sống",
    date: "2025-10-12",
  },
  {
    id: 5,
    title: "Lập trình TypeScript cho người mới",
    author: "Lê Huy",
    thumbnail: "https://miro.medium.com/v2/resize:fit:1200/0*cy5S4LnOIInTBXed.png",
    content: `
TypeScript là ngôn ngữ lập trình được phát triển bởi Microsoft, mở rộng từ JavaScript với khả năng kiểm tra kiểu tĩnh (static typing). 
Điều này giúp bạn phát hiện lỗi sớm trong quá trình phát triển và tăng độ tin cậy của code.

Điểm mạnh của TypeScript nằm ở **hệ thống kiểu dữ liệu mạnh mẽ**, **tự động gợi ý code thông minh**, và **hỗ trợ OOP (Lập trình hướng đối tượng)**. 
Khi viết ứng dụng lớn, TypeScript giúp dễ dàng quản lý cấu trúc, tránh lỗi “undefined” thường gặp trong JavaScript.

Để bắt đầu, bạn chỉ cần cài đặt:
\`\`\`bash
npm install -g typescript
\`\`\`
Sau đó tạo file \`index.ts\` và biên dịch bằng:
\`\`\`bash
tsc index.ts
\`\`\`

Học TypeScript không chỉ giúp bạn viết code rõ ràng hơn, mà còn mở đường cho việc làm việc với các framework hiện đại như **React**, **Angular**, và **Next.js**.`,
    category: "Công nghệ",
    date: "2025-10-10",
  },
];
