# trang-chu

## Purpose
Trang chủ: thẻ vé buổi gợi ý, chọn buổi khác, hôm nay đã tập, thẻ tuần này / buổi gần nhất, việc cần làm, thời gian dự kiến. Phòng HLV ở đầu Trang chủ máy HLV: spec `hlv`. Khái niệm: [Độ hồi phục](/knowledge/domain/hoi-phuc.md).

## Requirements

### Requirement: Thẻ vé buổi gợi ý
Đầu Trang chủ SHALL có thẻ vé buổi gợi ý chọn theo điểm = hồi phục (60%) + set còn thiếu so với mục tiêu tuần (25%) + lâu chưa tập (15%) − 0,5 nếu hồi phục < 66% − 0,6 × tỉ lệ set đang đau nặng; thẻ ghi nhãn "Gợi ý hôm nay / Gợi ý buổi tiếp theo / Bạn chọn / Bạn chọn · đúng gợi ý", tên buổi, số bài · set · thời gian dự kiến · lần cuối, 4 bài đầu kèm mức tạ (▲ lên tạ, ⚠ đau, "Bỏ · đau"), dòng "vì sao gợi ý" và nút Bắt đầu (khoá nếu ngày không có bài) (BR-06.2).

#### Scenario: trang-chu.goi-y.hoi-phuc-thap
- **GIVEN** ngày "Ngực" hồi phục 40%, ngày "Chân" hồi phục 100%, cùng số set thiếu
- **WHEN** Trang chủ hiện
- **THEN** thẻ vé gợi ý "Chân" với nhãn "Gợi ý hôm nay"

#### Scenario: trang-chu.goi-y.ngay-rong
- **GIVEN** ngày được chọn không có bài
- **WHEN** thẻ vé hiện
- **THEN** nút Bắt đầu bị khoá

### Requirement: Chọn buổi khác
Trang chủ SHALL có dải chip các ngày tập (chấm màu hồi phục, nhãn "Gợi ý") và chip "Tự chọn bài"; chọn chip thì thẻ vé đổi theo; buổi chọn chưa hồi phục mà có buổi hồi phục tốt hơn thì cảnh báo kèm nút "Đổi sang …" (BR-06.3).

#### Scenario: trang-chu.chon.canh-bao
- **GIVEN** "Ngực" chưa hồi phục, "Chân" sẵn sàng
- **WHEN** người dùng chọn chip "Ngực"
- **THEN** thẻ vé đổi sang "Ngực" kèm cảnh báo và nút "Đổi sang Chân"

### Requirement: Hôm nay đã tập
Khi hôm nay đã có buổi, Trang chủ SHALL hiện thẻ "Hôm nay đã tập …" với "Tập tiếp" (mở lại) và "Xem lại", và thẻ vé chuyển sang "Gợi ý buổi tiếp theo" (BR-06.4).

#### Scenario: trang-chu.da-tap.tap-tiep
- **GIVEN** hôm nay đã lưu buổi "Lưng"
- **WHEN** Trang chủ hiện
- **THEN** có thẻ "Hôm nay đã tập Lưng" với nút Tập tiếp và Xem lại

### Requirement: Thẻ Tuần này và Buổi gần nhất
Trang chủ SHALL có thẻ Tuần này (số buổi / mục tiêu = max(số ngày tập, 3), số set, thanh tiến độ, bấm mở Tiến độ) và thẻ Buổi gần nhất (tên, số set, thời lượng, bấm mở buổi; chưa có buổi nào thì mời xem giáo án) (BR-06.5).

#### Scenario: trang-chu.tuan.muc-tieu
- **GIVEN** giáo án 2 ngày, tuần này đã tập 1 buổi
- **WHEN** Trang chủ hiện
- **THEN** thẻ Tuần này ghi 1/3 buổi

### Requirement: Việc cần làm
Trang chủ SHALL gom nhắc việc thành thẻ lật ngang có chấm trang (đủ cả trong chuông) theo thứ tự: máy chưa có vai mà có nhiều hồ sơ (quét QR HLV); kế hoạch tuần chưa duyệt; tuần deload ("Xong deload, bắt đầu chu kỳ mới" đặt lại ngày bắt đầu chu kỳ); cơ thể chưa hồi phục (theo nhịp tim nghỉ / HRV); chụp ảnh body (≥ 28 ngày); tải thư viện hình ("Để sau" 7 ngày); bài nhóm "Khác" hoặc có thể gán nhầm nhóm cơ (BR-06.6; mục sao lưu định kỳ đã bỏ theo PA-36).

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

### Requirement: Việc cần làm trống và kế hoạch đã duyệt
Khi không có việc, Trang chủ SHALL không hiện thẻ Việc cần làm và ẩn chấm chuông; khi kế hoạch tuần đã duyệt, có thẻ "Tuần … · đã duyệt · n bài lên tạ" với "Xem / sửa kế hoạch" (BR-06.6).

#### Scenario: trang-chu.viec.da-duyet
- **GIVEN** kế hoạch tuần đã duyệt với 2 bài lên tạ
- **WHEN** Trang chủ hiện
- **THEN** có thẻ "Tuần … · đã duyệt · 2 bài lên tạ" với nút "Xem / sửa kế hoạch"

### Requirement: Thời gian dự kiến
App SHALL tính thời gian dự kiến = Σ bài [số set × (rep × giây/rep + 5) + (số set − 1) × nghỉ + drop (3 × (10 rep + 10 s)) + khởi động (170 s bài lớn, 60 s bài cô lập) + 60 s chuyển bài] (BR-06.8).

#### Scenario: trang-chu.du-kien.mot-bai
- **GIVEN** một bài cô lập 3×10, nhịp rep 3 s, nghỉ 60 s, có khởi động, không drop
- **WHEN** app tính thời gian dự kiến
- **THEN** kết quả là 3 × 35 + 2 × 60 + 60 + 60 = 345 giây
