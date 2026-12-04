# ui

## Purpose
Giao diện chung: hai bộ màu, hiệu ứng, popup (đóng bằng ×, kéo xuống) và chữ không chọn được. Quy ước thiết kế: [Giao diện](/knowledge/ui/giao-dien.md).

## Requirements

### Requirement: Hai giao diện
App SHALL có đúng hai giao diện: Hổ Phách (mặc định, tối ấm nhấn cam) và Đen Tuyền (đen OLED nhấn vàng); đổi giao diện đổi cả màu thanh trạng thái và được nhớ qua lần mở sau; dữ liệu cũ có giao diện cũ (Đen Vàng, Lửa Địa Ngục, Băng Ngục, Huyết Nguyệt, Trắng Tinh, Neon) tự chuyển về Hổ Phách một lần; người mới (hồ sơ chưa có giáo án/buổi tập) chọn Đen Tuyền thì lần mở sau vẫn giữ (BR-00.6, BR-11.1).

#### Scenario: ui.giao-dien.nho-lua-chon
- **GIVEN** hồ sơ mới chưa có giáo án
- **WHEN** người dùng chọn Đen Tuyền rồi mở lại app
- **THEN** app vẫn dùng Đen Tuyền

#### Scenario: ui.giao-dien.du-lieu-cu
- **GIVEN** dữ liệu cũ có giao diện "Neon" và chưa có cờ `skin22`
- **WHEN** app mở
- **THEN** giao diện là Hổ Phách và cờ `skin22` được đặt

### Requirement: Hiệu ứng, âm thanh, rung bật tắt được
App SHALL cho bật/tắt hiệu ứng (dập ✓, dấu XONG, KỶ LỤC MỚI, chớp viền), tôn trọng "Giảm chuyển động" của hệ điều hành, và cho bật/tắt riêng âm thanh hiệu ứng, rung phản hồi, chấm độ khó (BR-11.2).

#### Scenario: ui.hieu-ung.giam-chuyen-dong
- **GIVEN** hệ điều hành bật Giảm chuyển động
- **WHEN** người dùng xong một set
- **THEN** không có chuyển động trang trí, kết quả hiện ngay

### Requirement: Nút đóng popup
Mọi popup (bảng, trình xem ảnh, hộp báo hết giờ) SHALL có nút × ở góc trên phải; bấm × đóng popup và giữ nguyên trang nền (BR-27.1).

#### Scenario: ui.popup.nut-x
- **GIVEN** bảng sửa bài đang mở
- **WHEN** người dùng bấm ×
- **THEN** bảng đóng, trang Lịch tập phía sau không đổi

### Requirement: Kéo xuống để đóng
App SHALL đóng popup khi người dùng kéo vạch đầu popup (hoặc thanh trên trình xem ảnh) xuống quá 90 px; kéo ngắn hơn thì popup trở lại chỗ cũ; không kích hoạt khi kéo trong ô nhập, ô chọn, ảnh so sánh hay biểu đồ (BR-27.2).

#### Scenario: ui.popup.keo-du
- **WHEN** người dùng kéo vạch đầu popup xuống 120 px rồi thả
- **THEN** popup đóng

#### Scenario: ui.popup.keo-ngan
- **WHEN** người dùng kéo xuống 40 px rồi thả
- **THEN** popup trở lại vị trí cũ

### Requirement: Chữ không chọn được
App SHALL không cho chọn mọi chữ không sửa được (nhãn, nút, tab, tiêu đề, mô tả, nội dung thẻ), kể cả nhấn đúp hay kéo; ô nhập, ô soạn thảo vẫn chọn và sửa bình thường (BR-27.4).

#### Scenario: ui.chu.nhan-dup
- **WHEN** người dùng nhấn đúp vào tiêu đề một thẻ
- **THEN** không có đoạn chữ nào được chọn

#### Scenario: ui.chu.o-nhap
- **WHEN** người dùng nhấn đúp vào ô ghi chú
- **THEN** chữ trong ô được chọn và sửa được
