## REMOVED Requirements

### Requirement: Tự mở đầu tuần
**Reason**: Chủ repo bỏ Kế hoạch tuần (05/12/2026): lên tạ theo lịch tuần là phi lý, tạ chỉ lên khi đạt đủ rep.
**Migration**: Không còn bảng tự mở; `mig32` xoá `weekPlans`, `wpSkip`. Gợi ý từng bài theo `goi-y-ta` (tăng theo rep).

### Requirement: Bước 1 tuần trước
**Reason**: Gỡ cùng Kế hoạch tuần.
**Migration**: Số buổi, set, tấn tạ và nhóm cơ thiếu set vẫn xem ở Tiến độ và thẻ "Kiểm tra giáo án tuần".

### Requirement: Bước 2 trọng tâm
**Reason**: Gỡ cùng Kế hoạch tuần; chế độ Ưu tiên 1 nhóm cơ không còn.
**Migration**: Deload theo chu kỳ tự động (`goi-y-ta` "Tuần deload"); buổi tập theo đúng thứ tự giáo án.

### Requirement: Bước 3 duyệt mức tạ
**Reason**: Gỡ cùng Kế hoạch tuần.
**Migration**: Mức tạ mỗi buổi lấy từ gợi ý từng bài; tự chỉnh bằng "Mức tạ đang tập" trong Giáo án.

### Requirement: Duyệt kế hoạch
**Reason**: Gỡ cùng Kế hoạch tuần.
**Migration**: `mig32` xoá kế hoạch đã lưu; Trang chủ không còn thẻ "đã duyệt".
