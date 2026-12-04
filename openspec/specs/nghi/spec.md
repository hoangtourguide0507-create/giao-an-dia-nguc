# nghi

## Purpose
Đồng hồ nghỉ giữa set, báo hết giờ trong app và bằng thông báo, báo bài kế tiếp, đếm ngược sau set khởi động. Thông báo đẩy: spec `thong-bao`.

## Requirements

### Requirement: Thời gian nghỉ
Thời gian nghỉ SHALL là nghỉ riêng của bài, hoặc theo nhịp nghỉ chung: Nhanh (chân 90s · thân trên 60s · cô lập 45s), Chuẩn (120 · 90 · 60, mặc định), Nặng (180 · 150 · 90) (BR-04.1).

#### Scenario: nghi.thoi-gian.nhip-nang
- **GIVEN** nhịp nghỉ Nặng, bài lớn chân/hông nghỉ Tự động
- **WHEN** người dùng xong một set
- **THEN** đồng hồ nghỉ đặt 180 giây

### Requirement: Thanh nghỉ
Thanh nghỉ SHALL hiện thời gian còn lại và nút −15s, +15s, Bỏ qua; −15s khi còn ≤ 15s là bỏ qua; 10 giây cuối sáng viền; 3 giây cuối đếm tick và rung (BR-04.2).

#### Scenario: nghi.thanh.tru-15-cuoi
- **GIVEN** còn 10 giây nghỉ
- **WHEN** người dùng bấm −15s
- **THEN** nghỉ kết thúc như bấm Bỏ qua

### Requirement: Hết giờ trong app
Hết giờ SHALL rung, chuông và hiện hộp "Hết giờ nghỉ · <tên người tập nếu máy có nhiều người>" — "Vào set tiếp: <bài>", nút "Vào set tiếp" tắt hộp; app chạy nền lúc hết giờ thì khi mở lại hiện hộp kèm "Đã hết giờ từ … trước"; app đang mở thì không gửi thêm thông báo hệ thống (BR-04.3, BR-22.5).

#### Scenario: nghi.het-gio.mo-lai
- **GIVEN** app ở nền và hết giờ nghỉ 2 phút trước
- **WHEN** người dùng mở lại app
- **THEN** hộp báo hiện kèm "Đã hết giờ từ 2 phút trước"

#### Scenario: nghi.het-gio.app-dang-mo
- **GIVEN** app đang hiện
- **WHEN** hết giờ nghỉ
- **THEN** có chuông và hộp báo, không có thông báo hệ thống

### Requirement: Báo hết giờ bằng thông báo
Khi bật Báo hết giờ nghỉ (Tài khoản → Thông báo), app ở nền lúc hết giờ SHALL hiện thông báo hệ thống "Hết giờ nghỉ" (qua service worker hoặc `Notification`); có máy chủ thông báo thì giờ nghỉ được hẹn ngay lúc bắt đầu nghỉ để báo đúng giờ cả khi khoá màn hình; +15s/−15s/Bỏ qua cập nhật hoặc huỷ hẹn (BR-04.4).

#### Scenario: nghi.thong-bao.hen-may-chu
- **GIVEN** đã cho phép thông báo và có máy chủ thông báo
- **WHEN** người dùng xong set và nghỉ bắt đầu
- **THEN** app gửi `/schedule` với thời điểm hết giờ

#### Scenario: nghi.thong-bao.bo-qua-huy
- **GIVEN** giờ nghỉ đã được hẹn trên máy chủ
- **WHEN** người dùng bấm Bỏ qua
- **THEN** app gửi `/cancel` cho hẹn đó

### Requirement: Không nghỉ trước drop set
App SHALL không nghỉ giữa các set drop ("Vào drop set ngay") (BR-04.5).

#### Scenario: nghi.drop.khong-nghi
- **WHEN** người dùng ✓ set chính cuối của bài có drop set
- **THEN** không có đồng hồ nghỉ và thẻ ghi "Vào drop set ngay"

### Requirement: Báo bài kế tiếp sau set cuối
Bấm ✓ set làm việc cuối của một bài (bài đã xong hết set, kể cả drop) SHALL bật nghỉ với đồng hồ, hộp báo và thông báo đẩy ghi "Sang bài tiếp: <bài kế tiếp chưa xong> · set 1", nút "Sang bài tiếp"; thanh nghỉ khi hết giờ ghi "Hết giờ nghỉ · sang bài tiếp"; bài kế tiếp là bài sau chưa xong, hết thì quay lại bài trước chưa xong; bấm Sang bài tiếp (hoặc ×) tắt báo và mở bài đó; bài còn set chưa xong giữ "Vào set tiếp: <bài này>"; xong hết mọi bài thì không bật nghỉ (BR-43.1, BR-43.2, BR-43.3).

#### Scenario: nghi.bai-tiep.sang-bai
- **GIVEN** bài 2 vừa xong set cuối, bài 3 chưa tập
- **WHEN** hết giờ nghỉ và người dùng bấm "Sang bài tiếp"
- **THEN** hộp báo tắt và bài 3 mở

#### Scenario: nghi.bai-tiep.xong-het
- **WHEN** người dùng ✓ set cuối của bài cuối cùng còn lại
- **THEN** không có đồng hồ nghỉ

### Requirement: Đếm ngược sau set khởi động
Bấm một set khởi động khi bài chưa có set chính ✓ SHALL bật nghỉ 60 giây (chuông, rung, thông báo như nghỉ giữa set): còn bậc khởi động chưa bấm thì ghi "Vào set khởi động tiếp: 45 kg × 5" (nút Vào set khởi động); đã bấm hết thì "Vào set chính: <bài> · set 1 · 60 kg × 10" (nút Vào set chính); bài đã có set chính ✓ thì bấm khởi động không đếm ngược; ✓ set chính thì nghỉ của set chính thay thế (BR-50.2).

#### Scenario: nghi.khoi-dong.vao-set-chinh
- **GIVEN** bài 60 kg có 2 bậc khởi động, bậc 1 đã bấm
- **WHEN** người dùng bấm bậc khởi động cuối
- **THEN** nghỉ 60 giây ghi "Vào set chính: <bài> · set 1 · 60 kg × 10"

#### Scenario: nghi.khoi-dong.da-co-set-chinh
- **GIVEN** bài đã có 1 set chính ✓
- **WHEN** người dùng bấm một bậc khởi động
- **THEN** không có đồng hồ nghỉ
