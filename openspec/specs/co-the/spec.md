# co-the

## Purpose
Tiến độ → Cơ thể / Ảnh: giới tính, chiều cao, số đo, đánh giá thành phần cơ thể, biểu đồ, ảnh trước/sau; đồng bộ số đo và ảnh từ học viên tới HLV. Khái niệm: [Cơ thể & số đo](/knowledge/domain/co-the.md). Ngưỡng chờ `kiem-chung-y-khoa`.

## Requirements

### Requirement: Giới tính và chiều cao
App SHALL cho chọn giới tính (để so mức chuẩn, đổi được) và nhập chiều cao (cm) theo hồ sơ ở Tài khoản → Chỉ số cơ thể, dùng tính BMI (BR-10.1, BR-11.5).

#### Scenario: co-the.ho-so.chieu-cao
- **WHEN** người dùng nhập chiều cao 170
- **THEN** tab Cơ thể dùng 170 cm để tính BMI

### Requirement: Nhập số đo
App SHALL cho nhập số đo theo ngày (không chọn ngày tương lai): cân nặng, % mỡ, khối cơ xương, vòng eo, mỡ nội tạng, ít nhất 1 chỉ số; mỗi ngày tối đa 1 lần đo (trùng ngày thì gộp); sửa, xoá (bấm 2 lần) (BR-10.2).

#### Scenario: co-the.so-do.gop-ngay
- **GIVEN** đã có lần đo hôm nay chỉ có cân nặng
- **WHEN** người dùng nhập % mỡ cho hôm nay
- **THEN** hôm nay vẫn chỉ có một lần đo gồm cả cân nặng và % mỡ

#### Scenario: co-the.so-do.offline
- **GIVEN** máy vai HV mất mạng
- **WHEN** học viên thêm một lần đo
- **THEN** lần đo lưu trên máy và hiện ngay trong tab Cơ thể

#### Scenario: co-the.so-do.resync
- **GIVEN** máy HV có lần đo chưa gửi
- **WHEN** có mạng lại
- **THEN** bản ghi `do@hv` được gửi và máy HLV nhận vào đúng hồ sơ học viên

### Requirement: Lần đo gần nhất và BMI
App SHALL hiện 4 ô chỉ số so với lần đo cuối của tháng trước (hoặc lần đầu), đánh giá mức chuẩn: mỡ nam 10–20% / nữ 18–28%; eo nam < 90 / nữ < 80 cm; mỡ nội tạng < 10; dòng BMI = cân nặng gần nhất ÷ chiều cao² theo ngưỡng châu Á (< 18,5 thiếu cân · 18,5–22,9 bình thường · 23–24,9 tiền thừa cân · ≥ 25 thừa cân); thiếu chiều cao hoặc cân nặng thì nhắc nhập (BR-10.3).

#### Scenario: co-the.bmi.tien-thua-can
- **GIVEN** chiều cao 170 cm, cân nặng 68 kg
- **WHEN** tab Cơ thể hiện
- **THEN** BMI 23,5 "tiền thừa cân"

### Requirement: Đánh giá thành phần cơ thể
App SHALL đánh giá giữa 2 mốc (cần cân nặng + % mỡ) dùng khối cơ xương nếu có, không thì khối nạc; chênh < 0,3 kg coi như không đổi; 9 kết luận: Tăng cơ giảm mỡ · Tăng cơ mỡ giữ · Tăng cả hai (mỡ nhanh hơn / có kiểm soát) · Giảm mỡ giữ cơ · Giảm mỡ mất cơ · Đang mất cơ · Đang tăng mỡ · Ổn định, kèm lời khuyên (BR-10.4).

#### Scenario: co-the.danh-gia.tang-co-giam-mo
- **GIVEN** mốc trước 70 kg 20% mỡ, mốc sau 70 kg 18% mỡ
- **WHEN** app đánh giá
- **THEN** kết luận "Tăng cơ giảm mỡ"

### Requirement: Biểu đồ và danh sách đo
App SHALL vẽ biểu đồ Cơ & mỡ (2 đường, cần ≥ 2 lần đo có mỡ) · Cân nặng · % mỡ · Vòng eo và liệt kê 5 lần đo gần nhất với "Xem tất cả" (BR-10.5).

#### Scenario: co-the.bieu-do.mot-lan
- **GIVEN** chỉ có 1 lần đo có % mỡ
- **WHEN** tab Cơ thể hiện
- **THEN** không có biểu đồ Cơ & mỡ

### Requirement: Ảnh trước/sau
App SHALL cho thêm ảnh body theo 3 tư thế (Trước · Nghiêng · Sau), nhiều ảnh một lần (tối đa 24), tự đọc ngày chụp EXIF (hoặc ngày sửa file), sửa ngày/tư thế từng ảnh, đặt cùng ngày cho tất cả; lưới theo tháng × tư thế, ô trống bấm để thêm đúng tháng; ≥ 28 ngày chưa chụp thì nhắc; ghi chú nói rõ ảnh body lưu trên máy và (với máy HV) được đồng bộ cho HLV (BR-10.6, BR-37.2).

#### Scenario: co-the.anh.exif
- **WHEN** người dùng chọn ảnh có EXIF chụp ngày 01/11/2026
- **THEN** ảnh được xếp vào tháng 11/2026

#### Scenario: co-the.anh.offline
- **GIVEN** máy HV mất mạng
- **WHEN** học viên thêm ảnh body
- **THEN** ảnh lưu trong IndexedDB `photos` và hiện trong lưới

#### Scenario: co-the.anh.resync
- **GIVEN** máy HV có ảnh chưa gửi
- **WHEN** có mạng lại
- **THEN** ảnh được tải lên `/s/anh` và bản ghi `anh@hv` được gửi; lỗi mạng thì thử lại ở lượt sau

### Requirement: So sánh và xem ảnh body
App SHALL so sánh 2 ảnh cùng tư thế bằng thanh kéo, chọn ảnh Trước/Sau, kèm số đo gần ngày chụp (±21 ngày); xem ảnh cho đặt làm Trước/Sau, đổi ngày/tư thế, xoá (bấm 2 lần) (BR-10.6).

#### Scenario: co-the.anh.so-sanh
- **GIVEN** có ảnh Trước tháng 9 và tháng 11, lần đo cách ngày chụp 10 ngày
- **WHEN** người dùng mở so sánh
- **THEN** thanh kéo chia hai ảnh và số đo gần ngày chụp hiện cạnh mỗi ảnh

### Requirement: Số đo, ảnh, chiều cao, giới tính HV tự đồng bộ
Máy vai HV SHALL gửi mỗi lần đo (`do@hv`), ảnh (`anh@hv`, ảnh đã nén cùng ngày, tư thế) và chiều cao, giới tính (`ho-so@hv`) lên máy chủ khi thêm, sửa, xoá; dữ liệu có sẵn được gửi bù một lần, không báo; hướng dữ liệu chỉ HV → máy chủ → HLV (BR-37.1, BR-37.2, BR-37.3).

#### Scenario: co-the.dong-bo.gui-bu
- **GIVEN** máy HV đã có 10 lần đo trước khi cập nhật app
- **WHEN** app chạy lượt đồng bộ đầu tiên
- **THEN** 10 bản ghi được gửi với `backfill` và HLV không nhận thông báo

### Requirement: Máy HLV nhận dữ liệu cơ thể
Máy HLV SHALL nhận số đo, ảnh, chiều cao, giới tính của mọi HV vào đúng hồ sơ HV (mở app, có mạng, mỗi 20 giây); số đo/ảnh HLV từng nhập tay cho HV được thay bằng bản từ máy HV khi nhận bản ghi đầu tiên; danh sách học viên hiện lần đo gần nhất (ngày, cân nặng, % mỡ) (BR-37.4, BR-37.7).

#### Scenario: co-the.hlv.thay-ban-nhap-tay
- **GIVEN** HLV từng nhập tay 2 lần đo cho HV A
- **WHEN** máy HLV nhận bản ghi `do@hv` đầu tiên của A
- **THEN** 2 lần đo nhập tay bị thay bằng dữ liệu từ máy A

### Requirement: HLV chỉ xem dữ liệu cơ thể HV
Hồ sơ HV trên máy HLV SHALL ẩn và chặn thêm/sửa/xoá số đo và ảnh, đổi giới tính, nhập chiều cao (toast "Số đo và ảnh body do học viên tự cập nhật. HLV chỉ xem."); xem, biểu đồ, so sánh ảnh vẫn dùng được; hồ sơ tự tập của HLV và máy không vai giữ quyền sửa; HLV không gửi số đo/ảnh/hồ sơ cơ thể lên máy chủ và máy chủ trả 403 nếu HLV ghi (BR-37.5, BR-37.6).

#### Scenario: co-the.hlv.chan-sua
- **GIVEN** máy HLV đang mở hồ sơ học viên
- **WHEN** HLV tìm nút thêm lần đo
- **THEN** không có nút; mọi thao tác ghi bị chặn với toast "HLV chỉ xem"

#### Scenario: co-the.hlv.may-chu-403
- **WHEN** máy HLV gửi bản ghi `do@hv`
- **THEN** máy chủ trả 403

### Requirement: HV máy mới lấy lại dữ liệu cơ thể
Nối thẻ trên máy mới SHALL tải số đo, ảnh, chiều cao, giới tính từ máy chủ và gộp với dữ liệu trên máy theo thời điểm sửa (bản mới hơn thắng); mỗi ngày một lần đo (hai số đo cùng ngày khác mã: bản mới hơn thắng, bản kia bị xoá cả trên máy chủ); số đo khác ngày giữ cả hai; bản đã xoá trên máy sau thời điểm của bản máy chủ không sống lại (BR-37.9).

#### Scenario: co-the.may-moi.cung-ngay
- **GIVEN** máy mới có lần đo 01/12 sửa lúc 10:00, máy chủ có lần đo 01/12 khác mã sửa lúc 09:00
- **WHEN** học viên nối thẻ trên máy mới
- **THEN** chỉ còn lần đo sửa lúc 10:00, bản 09:00 bị xoá cả trên máy chủ

#### Scenario: co-the.may-moi.khong-song-lai
- **GIVEN** máy đã xoá lần đo X sau thời điểm sửa của X trên máy chủ
- **WHEN** máy kéo dữ liệu
- **THEN** X không xuất hiện lại
