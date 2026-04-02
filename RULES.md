# Quy tắc Vận hành (Business & Architecture Rules)

1. **Tablet-First Mobile Design:**
   - Toàn bộ giao diện phải được thiết kế cho màn hình cảm ứng ngang (Landscape Touch).
   - Vùng bấm (Touch targets) tối thiểu phải đạt 44x44px. Không thiết kế nút bấm quá nhỏ.
   - Không sử dụng các sự kiện `hover` làm luồng chính vì thiết bị cảm ứng không có chuột.

2. **Quản lý Trạng thái (State Management):**
   - Giỏ hàng (Order Cart) và ID Nhân viên (Session) bắt buộc quản lý tập trung bằng Zustand.
   - Không truyền props (Prop-drilling) quá 2 cấp độ.

3. **Luồng Dữ liệu (Data Flow):**
   - Mọi truy vấn Data đều phải đi qua thư mục `Services/`. UI Component chỉ làm nhiệm vụ hiển thị và gọi hàm, không chứa logic tính toán phức tạp (như trừ kho BOM).
