# thong-bao

## Purpose
Thông báo của app (Notification), máy chủ thông báo Web Push (`push-server/`), nhắc theo lịch, thông báo dữ liệu mới giữa HLV và học viên. Báo hết giờ nghỉ: spec `nghi`. Khái niệm: [Thông báo](/knowledge/domain/thong-bao.md).

## Requirements

### Requirement: Thông báo của app
Trang Tài khoản → Thông báo SHALL dùng `Notification` của điện thoại với các trạng thái: trình duyệt không hỗ trợ (trên iPhone nhắc mở bằng icon màn hình chính, iOS ≥ 16.4) · đã chặn (hướng dẫn bật lại) · chưa hỏi (nút Cho phép thông báo) · đã cho phép (bật/tắt Báo hết giờ nghỉ giữa set, nút Thử thông báo); người dùng từ chối khi được xin quyền thì báo rõ (BR-22.1).

#### Scenario: thong-bao.quyen.tu-choi
- **GIVEN** quyền thông báo chưa hỏi
- **WHEN** người dùng bấm Cho phép thông báo và từ chối
- **THEN** app báo rõ đã bị từ chối và hướng dẫn bật lại

### Requirement: Máy chủ thông báo
App SHALL có sẵn địa chỉ máy chủ thông báo dùng chung (`PUSH_SERVER`) và tự nối khi đã cho phép thông báo (lúc mở app và ngay sau khi bấm Cho phép thông báo); người dùng có thể dán địa chỉ máy chủ riêng → Kết nối máy chủ (kiểm tra, xin quyền, đăng ký đẩy) → Gửi thử; địa chỉ dán tay được ưu tiên; lỗi kết nối/gửi thử báo rõ; máy đã đăng ký tự đăng ký lại khi mở app (BR-22.2).

#### Scenario: thong-bao.may-chu.tu-noi
- **GIVEN** quyền thông báo đã cấp, chưa có đăng ký đẩy
- **WHEN** app mở
- **THEN** app đăng ký `PushManager` với khoá VAPID và gửi `/sub` tới `PUSH_SERVER`

#### Scenario: thong-bao.may-chu.dia-chi-rieng
- **GIVEN** người dùng dán địa chỉ máy chủ riêng
- **WHEN** app gọi máy chủ thông báo
- **THEN** app dùng địa chỉ dán tay thay cho `PUSH_SERVER`

### Requirement: Nhắc theo lịch
Khi có máy chủ thông báo, app SHALL cho Nhắc lịch tập (chọn thứ trong tuần + giờ, mặc định 17:30) và Tối Chủ nhật nhắc nhập số đo (BR-22.3).

#### Scenario: thong-bao.nhac.lich-tap
- **WHEN** người dùng bật Nhắc lịch tập thứ 2, 4, 6 lúc 17:30
- **THEN** app gửi `/remind` với 3 luật đúng thứ và giờ

### Requirement: Thông báo dữ liệu mới
Máy chủ SHALL gửi Web Push: học viên tập xong → máy HLV nhận "<tên> vừa tập xong · <buổi> · n bài · m set"; giáo án đổi → máy học viên nhận "HLV vừa cập nhật giáo án"; học viên thêm hoặc sửa số đo/ảnh (không phải gửi bù, không phải xoá) → máy HLV nhận "<tên> vừa cập nhật số đo"; buổi trước khi nối máy và dữ liệu gửi bù không báo; tắt công tắc Học viên tập xong / HLV cập nhật giáo án thì máy đó không nhận nữa (BR-22.4, BR-24.7, BR-37.8).

#### Scenario: thong-bao.du-lieu.tap-xong
- **GIVEN** máy HLV bật công tắc Học viên tập xong
- **WHEN** học viên "An" gửi buổi mới "Lưng" 5 bài 15 set
- **THEN** máy HLV nhận "An vừa tập xong · Lưng · 5 bài · 15 set"

#### Scenario: thong-bao.du-lieu.gui-bu
- **WHEN** máy học viên gửi lô buổi `backfill` sau khi nối lại
- **THEN** máy HLV không nhận thông báo

### Requirement: Bấm thông báo mở app
Service worker SHALL hiện thông báo đẩy (mặc định tiêu đề "Hết giờ nghỉ") và khi người dùng bấm thông báo thì đưa cửa sổ app lên hoặc mở app (BR-19.4).

#### Scenario: thong-bao.sw.bam-mo
- **GIVEN** app không có cửa sổ nào đang mở
- **WHEN** người dùng bấm thông báo
- **THEN** service worker mở cửa sổ app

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
