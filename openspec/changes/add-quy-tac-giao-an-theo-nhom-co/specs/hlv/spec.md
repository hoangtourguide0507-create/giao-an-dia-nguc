## ADDED Requirements

### Requirement: Nhắc HLV về giáo án sai luật
Máy HLV SHALL báo một lần cho mỗi bộ gợi ý giáo án (chữ ký `ruleSeen` theo hồ sơ): giáo án đã gửi học viên mà có gợi ý chưa báo thì hiện mục trong Việc cần làm của Phòng HLV ("Giáo án của <tên> có N điều cần xem"); giáo án sắp gửi mà có gợi ý chưa báo thì hiện hộp nhắc với Xem giáo án và Vẫn gửi; bộ gợi ý đã báo rồi SHALL không báo lại, và HLV vẫn gửi được giáo án còn sai luật (BR-02.1, BR-35).

#### Scenario: hlv.nhac-luat.giao-an-da-gui
- **GIVEN** học viên "An" đã nhận giáo án có ngày 2 bài và chưa từng được báo
- **WHEN** Phòng HLV hiện
- **THEN** Việc cần làm có "Giáo án của An có 1 điều cần xem" và chạm mở hồ sơ An

#### Scenario: hlv.nhac-luat.chi-mot-lan
- **GIVEN** HLV đã xem mục nhắc của An và không sửa giáo án
- **WHEN** Phòng HLV hiện lại
- **THEN** mục nhắc không còn hiện cho đúng bộ gợi ý đó

#### Scenario: hlv.nhac-luat.goi-y-moi-bao-lai
- **GIVEN** giáo án của An đã báo về ngày 2 bài
- **WHEN** HLV sửa tạo thêm ngày 9 bài
- **THEN** bộ gợi ý mới chưa báo nên được báo một lần

#### Scenario: hlv.nhac-luat.vi-pham-van-gui
- **GIVEN** HLV nhận hộp nhắc và chọn Vẫn gửi
- **WHEN** giáo án gửi
- **THEN** học viên nhận giáo án nguyên trạng và hộp nhắc không hiện lại cho bộ gợi ý đó

#### Scenario: hlv.nhac-luat.hv-khong-thay
- **GIVEN** máy vai HV
- **WHEN** Trang chủ hiện
- **THEN** không có Việc cần làm hay hộp nhắc về giáo án sai luật
