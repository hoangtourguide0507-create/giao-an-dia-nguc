# app-shell

## Purpose
Vỏ app: ngôn ngữ, thanh điều hướng 5 mục, đầu trang, nút quay lại, cài lên màn hình chính và chạy offline bằng service worker. Khái niệm: [Sản phẩm](/knowledge/product/overview.md), [Vỏ app](/knowledge/ui/app-shell.md).

## Requirements

### Requirement: Tiếng Việt và số định dạng Việt
App SHALL hiển thị mọi chữ bằng tiếng Việt và số theo định dạng Việt (dấu phẩy thập phân, ví dụ `42,5`) (BR-00.2).

#### Scenario: app-shell.ngon-ngu.so-thap-phan
- **GIVEN** một set 42.5 kg
- **WHEN** màn tập hiện set đó
- **THEN** số tạ hiện là `42,5`

### Requirement: Chỉ là gợi ý
App SHALL ghi rõ ở cuối trang Tài khoản rằng app chỉ gợi ý dựa trên số liệu người dùng ghi, không thay thế HLV hay bác sĩ (BR-00.3).

#### Scenario: app-shell.mien-tru.cuoi-tai-khoan
- **WHEN** người dùng mở trang Tài khoản và cuộn xuống cuối
- **THEN** có dòng nói app không thay thế HLV hay bác sĩ

### Requirement: Thanh điều hướng 5 mục
App SHALL có thanh dưới đúng 5 mục theo thứ tự Trang chủ · Lịch tập · Tập (nút tròn giữa) · Tiến độ · Tài khoản; nút Tập mở bảng chọn buổi khi chưa tập, quay lại màn tập (nhãn "Đang tập" và chấm báo) khi đang có buổi dở, và về Trang chủ khi chưa có giáo án (BR-00.4, BR-25.4).

#### Scenario: app-shell.nav.chua-tap
- **GIVEN** hồ sơ có giáo án và không có buổi dở
- **WHEN** người dùng bấm nút Tập
- **THEN** bảng "Bắt đầu buổi tập" mở với buổi gợi ý xếp đầu và mục Tự chọn bài

#### Scenario: app-shell.nav.dang-tap
- **GIVEN** đang có buổi tập dở
- **WHEN** người dùng ở tab khác và bấm nút Tập
- **THEN** app quay lại màn tập, nút hiện "Đang tập" kèm chấm báo

#### Scenario: app-shell.nav.chua-co-giao-an
- **GIVEN** hồ sơ chưa có ngày tập
- **WHEN** người dùng bấm nút Tập
- **THEN** app về Trang chủ

### Requirement: Đầu trang
App SHALL hiện ở đầu trang lời chào/tên người tập (bấm để đổi người tập hoặc mở Phòng HLV), thứ ngày hôm nay, chip chu kỳ "Tuần x/6" hoặc "Tuần deload", và chuông báo số việc cần làm (ẩn khi không có việc; bấm mở danh sách đủ) (BR-00.5).

#### Scenario: app-shell.header.chuong-an
- **GIVEN** không có việc cần làm nào
- **WHEN** Trang chủ hiện
- **THEN** chuông không có chấm số

#### Scenario: app-shell.header.chip-deload
- **GIVEN** chu kỳ đang ở tuần thứ 7
- **WHEN** đầu trang hiện
- **THEN** chip ghi "Tuần deload"

### Requirement: Nút quay lại đóng popup trước
App SHALL xử lý nút quay lại của trình duyệt (hoặc vuốt trái): đang có popup thì đóng popup trên cùng; không có popup mà đang ở tab khác Trang chủ thì về Trang chủ (BR-27.3).

#### Scenario: app-shell.back.dong-popup
- **GIVEN** một bảng đang mở trên tab Lịch tập
- **WHEN** người dùng bấm quay lại
- **THEN** bảng đóng và vẫn ở tab Lịch tập

#### Scenario: app-shell.back.ve-trang-chu
- **GIVEN** không có popup, đang ở tab Tiến độ
- **WHEN** người dùng bấm quay lại
- **THEN** app về Trang chủ

### Requirement: Cài lên màn hình chính
App SHALL cài được lên màn hình chính (manifest, icon, chạy toàn màn hình); dòng "Cài lên màn hình" ở Tài khoản ẩn khi đã chạy toàn màn hình (BR-19.1, BR-11.0).

#### Scenario: app-shell.pwa.manifest
- **WHEN** trình duyệt đọc `manifest.webmanifest`
- **THEN** có tên app, icon 192/512/maskable và `display` toàn màn hình

### Requirement: Chạy offline bằng service worker
Service worker SHALL lưu vỏ app khi cài; với trang: có mạng lấy bản mới và cập nhật cache, mất mạng dùng bản đã lưu; tài nguyên cùng nguồn ưu tiên cache; font Google trả bản lưu và làm mới ngầm; gói hình `.bin` không đi qua cache của service worker; chỉ đăng ký khi `https:` (BR-19.2).

#### Scenario: app-shell.offline.mo-trang-mat-mang
- **GIVEN** app đã mở một lần có mạng
- **WHEN** người dùng mở lại khi mất mạng
- **THEN** trang được trả từ cache và app chạy với dữ liệu trên máy

#### Scenario: app-shell.offline.bo-qua-bin
- **WHEN** app tải `exdb-1.bin`
- **THEN** service worker không chặn và không lưu tệp này vào cache

### Requirement: Mỗi phiên bản một cache
Service worker SHALL dùng một tên cache cho mỗi phiên bản (`CACHE` trong `sw.js`, dạng `gadn-vNN`) và xoá các cache khác tên khi bản mới kích hoạt (BR-19.3).

#### Scenario: app-shell.cache.xoa-cu
- **GIVEN** máy có cache `gadn-v100`
- **WHEN** service worker `gadn-v101` kích hoạt
- **THEN** cache `gadn-v100` bị xoá
