## RENAMED Requirements

- FROM: `### Requirement: Học viên không sửa giáo án`
- TO: `### Requirement: Chỉ máy HLV sửa giáo án`

## MODIFIED Requirements

### Requirement: Chỉ máy HLV sửa giáo án
Máy không phải HLV (vai HV hoặc chưa có vai) SHALL không thêm, sửa, xoá, đổi thứ tự ngày/bài/bài thay thế, không chép giáo án, không dùng giáo án mẫu, không mở Kho bài (toast "Giáo án do HLV quản lý"); sửa bài chỉ còn Mức tạ đang tập; vẫn Đổi bài khi tập (chính ↔ thay thế) nhưng không Đặt làm bài chính; chưa có giáo án thì thấy "Chờ HLV gửi giáo án"; máy chưa vai đã có giáo án từ trước giữ giáo án đó ở chế độ chỉ đọc (BR-35.3).

#### Scenario: giao-an.vai.hv-chi-muc-ta
- **GIVEN** máy vai HV có giáo án HLV gửi
- **WHEN** học viên chạm một bài trong Lịch tập
- **THEN** chỉ bảng Mức tạ đang tập mở

#### Scenario: giao-an.vai.hv-cho-giao-an
- **GIVEN** máy vai HV chưa có ngày tập
- **WHEN** Lịch tập hiện
- **THEN** app ghi "Chờ HLV gửi giáo án" thay cho màn tạo giáo án

#### Scenario: giao-an.vai.khong-vai-sua-duoc
- **GIVEN** máy chưa có vai và chưa có ngày tập
- **WHEN** Lịch tập hiện
- **THEN** app ghi "Chờ HLV gửi giáo án", có nút Quét mã QR, không có nút thêm ngày, giáo án mẫu hay Kho bài; ngày tập không thêm được (đảo nghĩa kịch bản cũ "thêm bình thường")

#### Scenario: giao-an.vai.khong-vai-giao-an-cu-chi-doc
- **GIVEN** máy chưa có vai đã có 3 ngày tập từ bản cũ
- **WHEN** người dùng chạm một bài trong Lịch tập
- **THEN** chỉ bảng Mức tạ đang tập mở, không thêm/xoá/đổi thứ tự được ngày hay bài, lịch sử buổi còn nguyên

#### Scenario: giao-an.vai.khong-vai-nhan-giao-an-hlv
- **GIVEN** máy chưa có vai quét thẻ học viên `GAV1` và HLV đã gửi giáo án
- **WHEN** đồng bộ chạy xong (cần mạng)
- **THEN** máy thành vai HV và Lịch tập hiện giáo án HLV gửi
- **WHEN** máy mất mạng sau đó
- **THEN** giáo án đã nhận vẫn xem và tập được offline, mất mạng chỉ chậm giáo án mới (`.offline`, `.resync` theo spec `sync`)

#### Scenario: giao-an.vai.hlv-van-sua
- **GIVEN** máy vai HLV (kể cả hồ sơ tự tập `sl:tu-tap`)
- **WHEN** HLV thêm một ngày tập
- **THEN** ngày được thêm bình thường

### Requirement: Giáo án mẫu cho mọi hồ sơ
Lịch tập SHALL có dòng "Giáo án mẫu · tại nhà / phòng gym" ngay dưới tiêu đề (trên hồ sơ học viên của HLV ghi "Giáo án mẫu cho <tên>"), chỉ hiện trên máy HLV, ẩn trên máy HV và máy chưa vai; banner "Học viên chưa có giáo án" có nút Dùng giáo án mẫu (BR-47.1).

#### Scenario: giao-an.mau.an-tren-hv
- **GIVEN** máy vai HV
- **WHEN** Lịch tập hiện
- **THEN** không có dòng Giáo án mẫu

#### Scenario: giao-an.mau.an-tren-khong-vai
- **GIVEN** máy chưa có vai
- **WHEN** Lịch tập hiện
- **THEN** không có dòng Giáo án mẫu
