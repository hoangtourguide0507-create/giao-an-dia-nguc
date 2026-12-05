## MODIFIED Requirements

### Requirement: Từng bài
App SHALL hiện "Tiến bộ nhiều nhất" (3 bài), "Đang chững" (giảm/đau, 4 bài), "Tất cả bài" theo nhóm cơ có tìm kiếm; chi tiết bài có nhãn gợi ý, mục tiêu kg (nếu có), biểu đồ Mức tạ / 1RM ước tính / Khối lượng (rê để xem giá trị), bảng 40 buổi gần nhất (set, cảm giác, ghi chú, drop, deload) và nút sửa; không có lộ trình theo tuần (BR-09.5).

#### Scenario: tien-do.bai.chi-tiet
- **WHEN** người dùng chạm một bài trong Tất cả bài
- **THEN** bảng chi tiết có ba biểu đồ và bảng buổi gần nhất

#### Scenario: tien-do.bai.khong-lo-trinh
- **WHEN** người dùng mở chi tiết một bài có mục tiêu 50 kg
- **THEN** bảng ghi "Mục tiêu 50 kg" và không có "Lộ trình tăng tạ 8 tuần tới"
