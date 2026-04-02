---
description: Quy trình gắn logic nghiệp vụ vào UI Component có sẵn.
---

1. **Đọc Cấu trúc Model**: Kiểm tra thư mục `src/Models/` để hiểu cấu trúc dữ liệu thực thể (ERD) liên quan.
2. **Cập nhật Zustand Store**: Nếu tính năng cần lưu trạng thái toàn cục (ví dụ: Giỏ hàng), mở file `src/Store/` và cập nhật các hàm action/state.
3. **Kết nối UI với Store**: Import custom hooks từ Zustand vào Component. Xóa dữ liệu Mock và thay thế bằng state thực.
4. **Xử lý Lỗi (Error Handling)**: Thêm logic try/catch hoặc hiển thị Toast Notification báo lỗi UI nếu logic nghiệp vụ thất bại.
