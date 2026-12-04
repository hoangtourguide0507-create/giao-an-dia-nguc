# nguoi-tap

## Purpose
Nhiều hồ sơ người tập trên một máy và vai của máy (HLV / HV / chưa có vai). Khái niệm: [Hồ sơ người tập](/knowledge/domain/ho-so.md), [Vai của máy](/knowledge/domain/vai-may.md).

## Requirements

### Requirement: Tối đa 8 người trên một máy
App SHALL cho tối đa 8 hồ sơ trên một máy (kể cả máy HLV), mỗi hồ sơ dữ liệu riêng; cài đặt giao diện/âm thanh/thông báo/máy chủ dùng chung (BR-12.1, BR-25.5).

#### Scenario: nguoi-tap.gioi-han.thu-chin
- **GIVEN** máy HLV có 8 hồ sơ
- **WHEN** HLV thêm học viên mới
- **THEN** app không tạo hồ sơ thứ 9 và báo đã đủ 8 người

### Requirement: Danh sách người tập
Danh sách người tập SHALL hiện màu đại diện, buổi tuần này, set, cân nặng + thay đổi so với ~1 tháng trước, lần tập cuối, "Đang tập"; máy HLV thêm được học viên (tên + gợi ý nhanh; có thể sao chép giáo án + ảnh máy của người khác, không chép mức tạ/lịch sử/số đo) rồi chuyển sang người đó; đổi tên; sao chép giáo án từ người khác (thêm vào / thay toàn bộ, chỉ chép một lần, không liên kết); xoá hồ sơ (xác nhận, xoá ảnh, video) (BR-12.2, BR-35 nguyên tắc).

#### Scenario: nguoi-tap.them.chep-giao-an
- **GIVEN** hồ sơ "Tôi" có giáo án và lịch sử
- **WHEN** HLV thêm học viên "Bình" chép giáo án từ "Tôi"
- **THEN** "Bình" có cùng ngày và bài nhưng không có lịch sử và mức tạ đang tập

### Requirement: Chuyển người
Chuyển người SHALL lưu người hiện tại, nạp người mới; nếu người đó đang tập dở thì vào thẳng màn tập (BR-12.3).

#### Scenario: nguoi-tap.chuyen.dang-tap
- **GIVEN** hồ sơ "Bình" đang có buổi dở
- **WHEN** người dùng chuyển sang "Bình"
- **THEN** app mở màn tập của buổi dở

### Requirement: Vai của máy
Máy SHALL có đúng một vai: HLV (đã quét QR HLV `GAH1`, có khoá HLV), HV (đã nối bằng thẻ `GAV1`) hoặc chưa có vai; mọi mục HLV (Phòng HLV, Bảng HLV, Thêm học viên, thẻ QR, Hồ sơ HLV) chỉ hiện trên máy HLV; máy chưa có vai có một hồ sơ, không thêm được người tập (BR-25.1, BR-12.6).

#### Scenario: nguoi-tap.vai.chua-co-vai
- **GIVEN** máy chưa có vai
- **WHEN** người dùng mở danh sách người tập
- **THEN** không có nút Thêm học viên

### Requirement: HLV vừa quản lý vừa tập
Hồ sơ HLV (mặc định "Tôi", id `sl:tu-tap`) SHALL là hồ sơ tự tập của HLV: không có thẻ học viên, không nằm trong danh sách học viên (BR-25.2).

#### Scenario: nguoi-tap.vai.hlv-khong-trong-ds
- **GIVEN** máy HLV có hồ sơ HLV và 2 học viên
- **WHEN** Tài khoản liệt kê mục Học viên
- **THEN** chỉ có 2 học viên

### Requirement: HV chỉ có tính năng HV
Máy HV SHALL không thấy Phòng HLV, Bảng HLV hay nút bật chế độ HLV; Tài khoản ghi "HV · máy này nối với HLV …" (BR-25.3).

#### Scenario: nguoi-tap.vai.hv
- **GIVEN** máy đã nối thẻ học viên
- **WHEN** Trang chủ hiện
- **THEN** không có khối Phòng HLV

### Requirement: HLV thấy cả hai bộ tính năng
Trang chủ của máy HLV SHALL có khối Phòng HLV ở đầu, rồi Trang chủ của hồ sơ đang xem; Tiến độ có nút Bảng HLV; không có công tắc chuyển chế độ (BR-25.4).

#### Scenario: nguoi-tap.vai.hlv-trang-chu
- **GIVEN** máy HLV
- **WHEN** Trang chủ hiện
- **THEN** khối Phòng HLV ở trên, thẻ vé buổi gợi ý của hồ sơ đang xem ở dưới

### Requirement: Dữ liệu chế độ HLV cũ
Máy có trường chế độ HLV cũ (`profiles.coach`) nhưng chưa có khoá HLV SHALL bỏ trường đó một lần khi mở app (mig30) và giữ mọi hồ sơ; còn nhiều hồ sơ thì Trang chủ báo "Quét mã QR HLV để làm HLV…" (BR-25.6, BR-12.6).

#### Scenario: nguoi-tap.du-lieu-cu.giu-ho-so
- **GIVEN** dữ liệu cũ có `profiles.coach` và 3 hồ sơ, không có khoá HLV
- **WHEN** app mở
- **THEN** `profiles.coach` bị bỏ, cả 3 hồ sơ còn và Trang chủ báo quét mã QR HLV
