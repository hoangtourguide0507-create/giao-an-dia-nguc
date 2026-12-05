## MODIFIED Requirements

### Requirement: Chuyển đổi một lần có cờ
App SHALL chạy mỗi chuyển đổi một lần duy nhất theo cờ: mọi bài về 3 set (`sets3`), bật khởi động mọi bài (`warmAll`), cách báo cũ Phím tắt iPhone → thông báo của app, giao diện cũ → Hổ Phách (`skin22`), tốc độ Thận trọng → Chuẩn (`mig29`, cả khi nạp gói đồng bộ cũ), gắn lại buổi cũ thiếu bài (`mig31`), bỏ chế độ HLV cũ (`mig30`), tên bài "tự trọng" → tên mới, tăng theo rep cho mọi hồ sơ và xoá kế hoạch tuần đã lưu `weekPlans`, `wpSkip` (`mig32`) (BR-20.1, BR-25.6, BR-33.5, BR-48.3).

#### Scenario: du-lieu-cu.mot-lan.sets3
- **GIVEN** dữ liệu đã có cờ `sets3` và một bài 5 set do người dùng đặt sau đó
- **WHEN** app mở lại
- **THEN** bài vẫn 5 set

#### Scenario: du-lieu-cu.mot-lan.gan-lai-buoi
- **GIVEN** hồ sơ học viên có buổi cũ thiếu `exId`, chưa có cờ `mig31`
- **WHEN** hồ sơ được mở
- **THEN** buổi được gắn bài và ngày theo tên, cờ `mig31` được đặt

#### Scenario: du-lieu-cu.mig32.chuyen
- **GIVEN** dữ liệu cũ có `progMode: 'linear'`, `weekPlans`, `wpSkip` và buổi cũ ghi `focus`, chưa có cờ `mig32`
- **WHEN** app mở
- **THEN** `progMode` là `double`, không còn `weekPlans` và `wpSkip`, buổi cũ còn nguyên, cờ `mig32` được đặt

#### Scenario: du-lieu-cu.mig32.mot-lan
- **GIVEN** dữ liệu đã có cờ `mig32`
- **WHEN** app mở lại
- **THEN** `progMode` không bị đổi lại
