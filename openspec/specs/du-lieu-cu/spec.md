# du-lieu-cu

## Purpose
Mở dữ liệu của bản cũ không mất dữ liệu: bổ sung trường, chuyển đổi một lần (có cờ), sửa trường hỏng, dọn khoá của tính năng đã gỡ. Playbook: [Thêm bước chuyển dữ liệu](/knowledge/playbooks/chuyen-doi-du-lieu.md). Kho dữ liệu: [Trạng thái hồ sơ](/knowledge/data/state-ho-so.md). Nguồn gốc từng cờ chuyển đổi: [Lịch sử PA](/knowledge/product/lich-su-pa.md).

## Requirements

### Requirement: Bổ sung trường thiếu
`loadState` / `migrateEx` SHALL bổ sung trường thiếu của bài (rep tối thiểu/tối đa/mục tiêu, ảnh, khởi động, mức tạ), chuyển nghỉ mặc định cũ sang "Tự động", sửa mảng/đối tượng hỏng thành rỗng (ảnh body, kế hoạch tuần, lịch), suy ra vùng cơ / nhóm cơ / hình minh hoạ từ tên bài, và đặt ngày bắt đầu giữ bài chính từ buổi đầu tiên có bài (BR-20.1).

#### Scenario: du-lieu-cu.truong.thieu-rep-min
- **GIVEN** bài cũ không có `repMin`
- **WHEN** app mở
- **THEN** bài có `repMin` hợp lệ và lịch sử không đổi

#### Scenario: du-lieu-cu.truong.hong
- **GIVEN** trạng thái có `bodyPhotos` không phải mảng
- **WHEN** app mở
- **THEN** `bodyPhotos` là mảng rỗng và app không lỗi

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

### Requirement: Dọn khoá của tính năng đã gỡ
Khi khởi động, app SHALL xoá khoá của tính năng đã gỡ (Drive, tài khoản mật khẩu, sao lưu file, Phím tắt, ntfy, lịch cũ, hoàn tác đồng bộ; danh sách khoá đầy đủ ở [Trạng thái hồ sơ](/knowledge/data/state-ho-so.md)) mà không động tới buổi tập, giáo án, số đo, ảnh.

#### Scenario: du-lieu-cu.don.giu-buoi
- **GIVEN** trạng thái cũ có `drv`, `lastBackupAt` và 20 buổi
- **WHEN** app khởi động
- **THEN** `drv` và `lastBackupAt` không còn, 20 buổi còn nguyên

### Requirement: Trường mới là tuỳ chọn
Mọi trường mới thêm vào bài, buổi, số đo hay gói đồng bộ SHALL là tuỳ chọn: dữ liệu thiếu trường được hiểu theo mặc định, và máy chưa cập nhật bỏ qua trường lạ mà không lỗi (SA tổng, nguyên tắc tương thích).

#### Scenario: du-lieu-cu.tuy-chon.may-cu
- **GIVEN** máy học viên bản cũ nhận buổi có trường `wu`
- **WHEN** máy cũ gộp buổi
- **THEN** buổi được nhận, chỉ thiếu phần khởi động trong tổng tạ
