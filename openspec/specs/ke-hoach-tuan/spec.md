# ke-hoach-tuan

## Purpose
Kế hoạch tuần ba bước (tuần trước, trọng tâm, duyệt mức tạ) mở đầu tuần. Khái niệm: [Chu kỳ & deload](/knowledge/domain/chu-ky.md), [Gợi ý mức tạ](/knowledge/domain/goi-y-ta.md).

## Requirements

### Requirement: Tự mở đầu tuần
App SHALL tính tuần từ thứ Hai và tự mở bảng kế hoạch tuần ở đầu tuần khi hồ sơ đã có giáo án và ≥ 1 buổi, chưa duyệt và chưa "Để sau" tuần đó (BR-07.1).

#### Scenario: ke-hoach-tuan.tu-mo.thu-hai
- **GIVEN** hồ sơ có giáo án và 5 buổi, tuần này chưa duyệt
- **WHEN** người dùng mở app thứ Hai
- **THEN** bảng kế hoạch tuần tự mở

#### Scenario: ke-hoach-tuan.tu-mo.de-sau
- **GIVEN** tuần này đã bấm "Để sau"
- **WHEN** người dùng mở lại app trong tuần
- **THEN** bảng không tự mở, banner vẫn mở được

### Requirement: Bước 1 tuần trước
Bước 1 SHALL hiện số buổi, set, tấn tạ tuần trước; số bài đã lên tạ; bài đang chững; nhóm cơ còn thiếu set (< 10 set/tuần) (BR-07.2).

#### Scenario: ke-hoach-tuan.buoc-1.nhom-thieu
- **GIVEN** tuần trước nhóm Vai có 6 set
- **WHEN** bước 1 hiện
- **THEN** Vai nằm trong danh sách nhóm còn thiếu set

### Requirement: Bước 2 trọng tâm
Bước 2 SHALL cho chọn Cân bằng · Ưu tiên 1 nhóm (Ngực/Lưng/Vai/Chân/Tay có trong giáo án) · Deload; đủ 6 tuần thì mặc định chọn Deload; Ưu tiên đưa bài nhóm ưu tiên lên đầu buổi và ngày có 1–2 bài nhóm đó được thêm 1 bài cùng nhóm lâu chưa tập (từ bài thay thế hoặc ngày khác); số set mọi bài giữ nguyên như giáo án và chữ hướng dẫn nói đúng như vậy (BR-07.3).

#### Scenario: ke-hoach-tuan.buoc-2.uu-tien
- **GIVEN** chọn Ưu tiên Vai, ngày "Ngực" có 1 bài vai ở cuối
- **WHEN** người dùng bắt đầu buổi "Ngực" trong tuần
- **THEN** bài vai lên đầu buổi, thêm 1 bài vai lâu chưa tập và số set mỗi bài không đổi

### Requirement: Bước 3 duyệt mức tạ
Bước 3 SHALL liệt kê theo ngày các bài có mức tạ thay đổi (theo gợi ý), mỗi bài có "✓ Theo" · "Giữ <mức cũ>" · tự chỉnh −/+ theo nấc; bài giữ nguyên thu gọn (BR-07.4).

#### Scenario: ke-hoach-tuan.buoc-3.tu-chinh
- **WHEN** người dùng bấm + trên một bài được gợi ý 42,5 kg, nấc 2,5
- **THEN** mức của bài thành 45 kg và ghi là tự chỉnh

### Requirement: Duyệt kế hoạch
Duyệt SHALL lưu kế hoạch của tuần (giữ tối đa 12 tuần gần nhất); buổi trong tuần dùng mức tạ đã duyệt; Trang chủ có thẻ "Tuần … · đã duyệt · n bài lên tạ" với "Xem / sửa kế hoạch"; duyệt Deload khi chưa có ngày bắt đầu chu kỳ không gây lỗi (BR-07.5).

#### Scenario: ke-hoach-tuan.duyet.luu
- **WHEN** người dùng duyệt kế hoạch có 3 bài lên tạ
- **THEN** `weekPlans` có khoá thứ Hai tuần này và Trang chủ ghi "đã duyệt · 3 bài lên tạ"

#### Scenario: ke-hoach-tuan.duyet.deload-chua-chu-ky
- **GIVEN** hồ sơ chưa có ngày bắt đầu chu kỳ
- **WHEN** người dùng duyệt Deload
- **THEN** kế hoạch được lưu và trang không có lỗi JS
