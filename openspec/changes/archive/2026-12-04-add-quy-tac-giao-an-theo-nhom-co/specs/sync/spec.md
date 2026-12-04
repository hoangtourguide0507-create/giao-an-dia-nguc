## ADDED Requirements

### Requirement: Giữ bản gửi khi giáo án có gợi ý chưa báo
Khi máy HLV sắp gửi `plan@hlv` mà giáo án có bộ gợi ý giáo án chưa báo (chữ ký chưa có trong `ruleSeen` của hồ sơ), app SHALL giữ bản gửi đó, báo HLV một lần và ghi trạng thái gửi "Chưa gửi · có điều cần xem" cùng nút Gửi ngay; HLV chọn Vẫn gửi, hoặc lưu giáo án lần nữa sau khi đã được báo, thì giáo án gửi đi; giáo án không có gợi ý, hoặc có bộ gợi ý đã báo, SHALL gửi bình thường như trước (BR-35).

#### Scenario: sync.giu-ban-gui.lan-dau
- **GIVEN** HLV lưu giáo án của An có ngày 2 bài, bộ gợi ý chưa báo
- **WHEN** đến lượt gửi sau 1,5 giây
- **THEN** giáo án chưa gửi, trạng thái ghi "Chưa gửi · có điều cần xem" và hộp nhắc hiện một lần

#### Scenario: sync.giu-ban-gui.van-gui
- **GIVEN** giáo án của An đang bị giữ
- **WHEN** HLV chọn Vẫn gửi
- **THEN** giáo án gửi lên máy chủ và học viên nhận ở lượt đồng bộ kế tiếp

#### Scenario: sync.giu-ban-gui.da-bao-gui-binh-thuong
- **GIVEN** bộ gợi ý đã báo rồi
- **WHEN** HLV lưu thêm một thay đổi giáo án
- **THEN** giáo án gửi bình thường, không giữ

#### Scenario: sync.giu-ban-gui.offline
- **GIVEN** HLV đang offline và giáo án có gợi ý đã báo
- **WHEN** có mạng lại
- **THEN** bản chưa gửi được gửi ở lượt kế tiếp (`.resync` theo requirement Giáo án một chiều)

#### Scenario: sync.giu-ban-gui.hv-khong-anh-huong
- **GIVEN** máy vai HV
- **WHEN** đồng bộ chạy
- **THEN** không có bản giữ nào và việc nhận giáo án HLV không đổi
