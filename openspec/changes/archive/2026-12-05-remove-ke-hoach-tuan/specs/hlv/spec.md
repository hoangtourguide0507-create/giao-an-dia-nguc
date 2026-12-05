## MODIFIED Requirements

### Requirement: Phòng HLV
Máy HLV SHALL có Phòng HLV ở đầu Trang chủ gồm: tổng quan cả đội (buổi/tấn tạ 7 ngày, bài đã lên tạ 4 tuần, số bài nên lên tạ, người cần để ý), lưới hoạt động 14 ngày; Việc cần làm (học viên đang tập · chưa tập buổi nào (mở Thẻ QR) · ≥ 4 ngày chưa tập · đang đau · ô bài nên đổi); hồ sơ HLV không nằm trong Phòng HLV (BR-12.5; mục duyệt kế hoạch tuần đã bỏ).

#### Scenario: hlv.phong.chua-tap-mo-qr
- **GIVEN** học viên "An" chưa tập buổi nào
- **WHEN** HLV chạm mục "An chưa tập buổi nào" trong Việc cần làm
- **THEN** sheet Thẻ QR của "An" mở

#### Scenario: hlv.phong.khong-duyet-ke-hoach
- **GIVEN** học viên "An" đã tập trong tuần
- **WHEN** Phòng HLV hiện
- **THEN** không có mục "Duyệt kế hoạch tuần cho An" và tổng quan có ô "bài nên lên tạ"
