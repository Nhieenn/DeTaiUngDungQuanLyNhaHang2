---
description: Quy trình tự động phân tích code thay đổi và tạo commit chuẩn hóa theo Conventional Commits.
---

# Quy trình Git Version Control

1. **Kiểm tra Trạng thái (Check Status)**
   Sử dụng `run_command` để chạy `git status` và `git diff` nhằm phân tích các thay đổi trong project.

2. **Kiểm soát Phân nhánh (Branch Check)**
// turbo
   Đảm bảo không commit trực tiếp vào `main`. Nếu đang ở `main`, tự động tạo nhánh mới dựa trên loại thay đổi:
   - `feature/` cho tính năng mới.
   - `fix/` cho sửa lỗi.
   - `ui/` cho cập nhật giao diện.

3. **Phân loại & Tạo Thông điệp (Generate Commit Message)**
   Phân tích `git diff` và đối chiếu với `RULES.md` để sinh commit message chuẩn hóa (ví dụ: `feat: add inventory dashboard`).

4. **Xác nhận & Commit (Stage & Commit)**
// turbo
   Thực hiện `git add .` và `git commit -m '<message>'`. Sau đó trình bày log kết quả cho người dùng.

5. **Đẩy mã nguồn (Push)**
// turbo
   Nếu người dùng yêu cầu, thực hiện `git push origin <branch-name>`.
