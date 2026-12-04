## ADDED Requirements

### Requirement: Thông báo học viên xin giáo án
Máy chủ SHALL gửi Web Push "<tên> đang chờ giáo án" tới máy HLV khi học viên gửi `xin@hv` mới thật (không phải gửi lại cùng bản, không trong 12 giờ sau bản trước); máy HLV tắt công tắc thông báo dữ liệu mới (nhãn "Học viên tập xong") thì không nhận; bấm thông báo mở app ở Phòng HLV (BR-27).

#### Scenario: thong-bao.xin-giao-an.hlv-nhan
- **GIVEN** máy HLV bật công tắc thông báo dữ liệu mới
- **WHEN** học viên "An" bấm Nhắc HLV gửi giáo án
- **THEN** máy HLV nhận "An đang chờ giáo án"

#### Scenario: thong-bao.xin-giao-an.khong-bao-lai
- **GIVEN** An đã nhắc cách đây 2 giờ
- **WHEN** An gửi lời nhắc mới
- **THEN** máy HLV không nhận thêm thông báo

#### Scenario: thong-bao.xin-giao-an.tat-cong-tac
- **GIVEN** máy HLV tắt công tắc thông báo dữ liệu mới
- **WHEN** học viên nhắc
- **THEN** máy HLV không nhận thông báo nhưng vẫn có mục Việc cần làm

#### Scenario: thong-bao.xin-giao-an.hv-khong-nhan
- **WHEN** học viên gửi lời nhắc
- **THEN** máy học viên không nhận thông báo nào
