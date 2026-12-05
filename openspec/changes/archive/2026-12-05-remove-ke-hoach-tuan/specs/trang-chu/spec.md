## REMOVED Requirements

### Requirement: Việc cần làm trống và kế hoạch đã duyệt
**Reason**: Gỡ Kế hoạch tuần.
**Migration**: Phần "không có việc thì ẩn thẻ và chấm chuông" nằm trong requirement "Việc cần làm" (scenario `trang-chu.viec.rong`).

## MODIFIED Requirements

### Requirement: Việc cần làm
Trang chủ SHALL gom nhắc việc thành thẻ lật ngang có chấm trang (đủ cả trong chuông) theo thứ tự: máy chưa có vai mà có nhiều hồ sơ (quét QR HLV); tuần deload ("Xong deload, bắt đầu chu kỳ mới" đặt lại ngày bắt đầu chu kỳ); cơ thể chưa hồi phục (theo nhịp tim nghỉ / HRV); chụp ảnh body (≥ 28 ngày); tải thư viện hình ("Để sau" 7 ngày); bài nhóm "Khác" hoặc có thể gán nhầm nhóm cơ; không có việc thì không hiện thẻ và ẩn chấm chuông (BR-06.6; mục sao lưu định kỳ và kế hoạch tuần đã bỏ).

#### Scenario: trang-chu.viec.deload
- **GIVEN** chu kỳ đang ở tuần deload
- **WHEN** người dùng bấm "Xong deload, bắt đầu chu kỳ mới"
- **THEN** ngày bắt đầu chu kỳ đặt lại và chip ghi "Tuần 1/6"

#### Scenario: trang-chu.viec.hrv
- **GIVEN** 5 lần đo nhịp tim nghỉ trong 14 ngày, trung bình 60 bpm, hôm nay đo 66 bpm
- **WHEN** Trang chủ hiện
- **THEN** Việc cần làm có mục cơ thể chưa hồi phục (ngưỡng: nhịp tim nghỉ ≥ trung bình + 5 bpm hoặc HRV ≤ 85% trung bình, cần ≥ 4 lần đo trong 14 ngày, lần đo trong 1 ngày gần nhất)

#### Scenario: trang-chu.viec.rong
- **GIVEN** không có việc nào
- **WHEN** Trang chủ hiện
- **THEN** không có thẻ Việc cần làm và chuông không có chấm

#### Scenario: trang-chu.viec.khong-ke-hoach-tuan
- **GIVEN** hồ sơ có giáo án và buổi tập, đầu tuần mới
- **WHEN** Trang chủ hiện
- **THEN** không có mục hay bảng "Kế hoạch tuần"
