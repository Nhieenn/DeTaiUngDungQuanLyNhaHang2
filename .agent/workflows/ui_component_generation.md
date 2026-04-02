---
description: Quy trình dựng giao diện React từ file thiết kế hoặc mô tả.
---

1. **Phân tích Yêu cầu**: Đọc mô tả UI. Xác định các Component con cần thiết, màu sắc, trạng thái (state) nội bộ.
2. **Khởi tạo File**: Tạo file `.tsx` trong thư mục `src/Views` hoặc `src/Components` tuân thủ NAMING_CONVENTIONS.md.
3. **Dựng Layout & Styling**: Viết mã JSX và áp dụng Tailwind CSS. Đảm bảo góc bo `rounded-2xl` và vùng bấm lớn cho Tablet.
4. **Tích hợp Logic giả lập (Mock)**: Tạo dữ liệu mock ngắn gọn để hiển thị trực quan (ví dụ: danh sách món ăn mẫu).
5. **Kiểm tra bằng Browser Agent**: Tự động render component lên trình duyệt cục bộ, chụp ảnh Artifact gửi cho người dùng xác nhận.
