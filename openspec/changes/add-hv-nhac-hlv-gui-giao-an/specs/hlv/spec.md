## ADDED Requirements

### Requirement: Việc cần làm: học viên đang chờ giáo án
Phòng HLV SHALL thêm mục "<tên> đang chờ giáo án" vào Việc cần làm khi học viên có lời nhắc `xin@hv` chưa xử lý; chạm mở hồ sơ học viên ở Lịch tập; mục biến mất khi giáo án của học viên có ít nhất một ngày tập sau thời điểm nhắc; máy HLV lưu thời điểm nhắc ở `planAsk` của hồ sơ học viên (BR-26, BR-35).

#### Scenario: hlv.cho-giao-an.hien-muc
- **GIVEN** học viên "An" chưa có giáo án và vừa nhắc
- **WHEN** Phòng HLV hiện
- **THEN** Việc cần làm có "An đang chờ giáo án"

#### Scenario: hlv.cho-giao-an.gui-xong-het-muc
- **GIVEN** mục "An đang chờ giáo án" đang hiện
- **WHEN** HLV gửi giáo án có ngày tập cho An
- **THEN** mục biến mất

#### Scenario: hlv.cho-giao-an.hv-khong-thay
- **GIVEN** máy vai HV
- **WHEN** Trang chủ hiện
- **THEN** không có mục "đang chờ giáo án" nào
