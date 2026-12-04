## ADDED Requirements

### Requirement: Học viên nhắc HLV gửi giáo án
Máy vai HV chưa có ngày tập SHALL hiện nút "Nhắc HLV gửi giáo án" dưới dòng "Chờ HLV gửi giáo án"; bấm thì app gửi lời nhắc cho HLV, ghi "Đã nhắc HLV lúc hh:mm" và khoá nút 12 giờ; khi mất mạng nút ghi "Sẽ gửi khi có mạng"; có giáo án rồi thì nút biến mất; máy chưa vai không có nút (BR-35.3).

#### Scenario: giao-an.nhac-hlv.hv-bam-nut
- **GIVEN** máy vai HV chưa có ngày tập, chưa nhắc lần nào
- **WHEN** học viên bấm "Nhắc HLV gửi giáo án"
- **THEN** app ghi "Đã nhắc HLV lúc hh:mm" và nút bị khoá

#### Scenario: giao-an.nhac-hlv.khoa-12-gio
- **GIVEN** học viên đã nhắc cách đây 3 giờ
- **WHEN** mở lại Lịch tập
- **THEN** nút bị khoá và ghi giờ đã nhắc; sau 12 giờ nút bấm lại được

#### Scenario: giao-an.nhac-hlv.mat-mang
- **GIVEN** máy HV mất mạng
- **WHEN** học viên bấm nút
- **THEN** nút ghi "Sẽ gửi khi có mạng" và lời nhắc gửi ở lần có mạng kế tiếp

#### Scenario: giao-an.nhac-hlv.co-giao-an-het-nut
- **GIVEN** HLV vừa gửi giáo án có ngày tập
- **WHEN** Lịch tập của học viên cập nhật
- **THEN** không còn nút nhắc

#### Scenario: giao-an.nhac-hlv.may-chua-vai-khong-nut
- **GIVEN** máy chưa có vai
- **WHEN** Lịch tập hiện
- **THEN** chỉ có nút Quét mã QR, không có nút nhắc HLV
