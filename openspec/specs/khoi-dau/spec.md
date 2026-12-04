# khoi-dau

## Purpose
Lần đầu mở app: màn chào mừng, giáo án mẫu 4 ngày và hồ sơ mặc định. Khái niệm: [Hồ sơ người tập](/knowledge/domain/ho-so.md), [Giáo án](/knowledge/domain/giao-an.md).

## Requirements

### Requirement: Màn chào mừng
App SHALL hiện màn chào mừng khi hồ sơ chưa có ngày tập: máy chưa có vai chỉ có lựa chọn Quét mã QR (mã HLV `GAH1` hoặc thẻ học viên `GAV1`) kèm lời "Giáo án do HLV soạn và gửi"; máy HLV có thêm Tạo ngày tập đầu tiên, Dùng giáo án mẫu, Giáo án tại nhà; máy HV thấy "Chờ HLV gửi giáo án". Trang chủ khi đó hiện màn khởi đầu cùng các việc cần làm (BR-01.1, BR-06.9, BR-35.3).

#### Scenario: khoi-dau.chao-mung.lan-dau
- **GIVEN** máy chưa có dữ liệu và chưa có vai
- **WHEN** người dùng mở app
- **THEN** Trang chủ hiện màn chào mừng chỉ có nút Quét mã QR, không có nút tạo ngày tập hay giáo án mẫu

#### Scenario: khoi-dau.chao-mung.hlv
- **GIVEN** máy vai HLV có hồ sơ chưa có ngày tập
- **WHEN** Trang chủ hiện
- **THEN** màn chào mừng có Tạo ngày tập đầu tiên, Dùng giáo án mẫu 4 ngày và Giáo án tại nhà

### Requirement: Giáo án mẫu phòng gym 4 ngày
App SHALL tạo giáo án mẫu 4 ngày (Lưng · Ngực + Tay sau · Chân · Vai + Tay trước), mỗi ngày 5 bài từ thư viện, mỗi bài 3×10, có khởi động; bài tạ đơn ghi kg mỗi tay, nấc 2,5 kg (BR-01.2).

#### Scenario: khoi-dau.mau.bon-ngay
- **WHEN** người dùng chọn "Dùng giáo án mẫu 4 ngày"
- **THEN** giáo án có 4 ngày, mỗi ngày 5 bài 3×10 bật khởi động

### Requirement: Hồ sơ mặc định
App SHALL đặt tên hồ sơ mặc định là "Tôi", hoặc lấy tên cũ trong cài đặt nếu có (BR-01.3).

#### Scenario: khoi-dau.ho-so.ten-mac-dinh
- **GIVEN** máy chưa có dữ liệu và không có tên cũ
- **WHEN** app tạo hồ sơ đầu tiên
- **THEN** hồ sơ tên "Tôi"
