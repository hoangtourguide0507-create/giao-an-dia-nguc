## ADDED Requirements

### Requirement: Lời nhắc xin giáo án
Máy HV SHALL gửi lời nhắc xin giáo án bằng bản ghi `xin@hv` (id cố định `xin`, không có nội dung riêng ngoài thời điểm), một chiều HV → máy chủ → HLV; máy chủ SHALL từ chối bản ghi `xin@hv` do HLV gửi (403) và id khác `xin`; lời nhắc chưa gửi được giữ lại và gửi khi có mạng, tối đa một lần mỗi 12 giờ; HLV gửi giáo án có ngày tập thì lời nhắc coi như đã xử lý; app cũ và máy chủ cũ bỏ qua hoặc từ chối loại lạ mà không báo lỗi (BR-37).

#### Scenario: sync.xin-giao-an.hv-gui
- **GIVEN** máy HV nối thẻ và chưa có giáo án
- **WHEN** học viên bấm nhắc
- **THEN** máy chủ có bản ghi `xin@hv` id `xin` của học viên

#### Scenario: sync.xin-giao-an.hlv-bi-tu-choi
- **WHEN** khoá HLV gửi bản ghi `xin@hv`
- **THEN** máy chủ trả 403 "Bản ghi này thuộc phía khác"

#### Scenario: sync.xin-giao-an.offline
- **GIVEN** máy HV mất mạng khi bấm nhắc
- **WHEN** có mạng lại
- **THEN** lời nhắc gửi ở lượt kế tiếp (`.resync`: máy mới nối không gửi lại lời nhắc cũ)

#### Scenario: sync.xin-giao-an.may-chu-cu
- **GIVEN** Worker chưa cập nhật nên từ chối loại bản ghi
- **WHEN** máy HV gửi lời nhắc
- **THEN** app giữ lời nhắc, không báo lỗi và thử lại ở lượt sau

#### Scenario: sync.xin-giao-an.may-chua-vai
- **GIVEN** máy chưa có vai (không có kênh đồng bộ)
- **WHEN** Lịch tập hiện
- **THEN** không có lời nhắc nào được gửi
