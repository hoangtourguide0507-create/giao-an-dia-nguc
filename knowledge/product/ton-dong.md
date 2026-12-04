---
type: Backlog
title: Tồn đọng — vấn đề mở, việc chưa làm, yêu cầu đã bỏ
description: Các vấn đề VD-xx còn mở, các mục "chưa làm" trong BR/SA và các nhóm BR đã bỏ, chuyển từ docs/VAN-DE-VA-CHIEN-LUOC.md và docs/BR.md.
tags: [backlog, issues, vd]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: vd
    resource: ../../docs/VAN-DE-VA-CHIEN-LUOC.md
---

# Cách dùng

Mã `VD-xx` giữ nguyên để tra cứu; vấn đề mới đánh số tiếp **VD-37**. Xử lý một vấn đề = một
OpenSpec change (lane fix hoặc feature); xong thì chuyển dòng sang mục "Đã xử lý" và ghi
`log.md`. Lịch sử các dòng ✅/⚪ cũ ở [VAN-DE-VA-CHIEN-LUOC.md](../../docs/VAN-DE-VA-CHIEN-LUOC.md) (lưu trữ).

# Vấn đề còn mở

| Mã | Mức | Vấn đề | Hướng xử lý đề xuất |
|---|---|---|---|
| VD-07 | Thấp | Lời chào mặc định "Chào Tôi" (hồ sơ mặc định tên "Tôi"), `renderHeader` | Không chào khi tên là "Tôi", hoặc hỏi tên lúc khởi đầu |
| VD-10 | Thấp | Khởi động khi mức tạ bằng đúng 1 nấc: gợi ý set "Nhẹ nhất" ở chính mức làm việc (`warmSets`) | Gợi ý set không tạ / rỗng tay |
| VD-17 | Thấp | Khoá chết `schedule`, `remindTime`, `remindBefore` trong `freshState().settings` (đã được `purgeJunk` dọn khi khởi động; còn khai báo mặc định) | Bỏ khỏi `freshState` khi có lược đồ v4 |
| VD-19 | Thấp | Hình minh hoạ tải từ `raw.githubusercontent.com`, font từ Google Fonts: phụ thuộc bên thứ ba, lộ IP | Tự host font; khuyến khích tải gói offline |
| VD-20 | Thấp | CSS chết (`.burst`, `.confetti`, `.rpl`, `.skinwipe`, `.medal`, `.sr`, `.sched`…) | Dọn CSS kèm chụp màn hình 2 giao diện |
| VD-21 | Cao | Một file `index.html` ~6.400 dòng, JS trong 1 IIFE, dòng rất dài; khó review, dễ xung đột | Giữ theo [Quyết định 0001](/decisions/0001-giu-kien-truc-mot-file.md); muốn tách module ES thì làm change riêng, có quyết định mới |
| VD-22 | Vừa | Chưa có CI (không có `.github/`) | Nay có hook post-merge chạy `bash tests/chay.sh` trên máy; CI từ xa vẫn chưa có |
| VD-27 | Thấp | Dữ liệu chỉ ở IndexedDB; Safari có thể xoá nếu lâu không mở và chưa cài PWA (máy HV/HLV đã có bản trên máy chủ) | Nhắc cài PWA; `storage.persist()` đã gọi |
| VD-28 | Thấp | Bảng kế hoạch tuần tự bật mỗi đầu tuần, có thể phiền | Thêm tuỳ chọn tắt tự bật |
| VD-29 | Thấp | Chưa kiểm tra khả năng tiếp cận (trình đọc màn hình, tương phản, hiệu ứng thẻ vé) | Thêm kiểm tra a11y tự động (axe) |
| VD-30 | Thấp | `window.__sota` lộ trạng thái và hàm nội bộ (API kiểm thử) | Giữ, ghi rõ là API kiểm thử |
| VD-36 | Thấp | Test `hub.spec.mjs` "học viên xoá buổi" chờ tới 45 giây; chạy cả bộ song song vượt 30 giây | Rút chu kỳ khi test hoặc tăng timeout riêng |

Hết hiệu lực vì tính năng đã gỡ (không chuyển thành việc): VD-09, VD-13, VD-14, VD-25, VD-34
(sao lưu file, đồng bộ claude.ai, Drive/Apps Script). VD-24 để trống.

# Việc ghi "chưa làm" trong BR/SA

- BR-32.6: ghi chú HLV cho từng buổi; so thời lượng với thời gian dự kiến.
- BR-28.6: ảnh máy tập của hồ sơ HLV và học viên chưa đồng bộ qua máy chủ (chờ cách gắn ảnh vào bài).
- BR-24.7 / [PA-34](/product/lich-su-pa.md): thông báo đẩy chưa kiểm trên iPhone thật; học viên chưa tải trước dữ liệu bằng service worker khi nhận thông báo.
- [PA-45](/product/lich-su-pa.md) · 2: banner "HLV vừa chỉnh giáo án" mới ở Lịch tập, chưa ở Trang chủ; HLV chưa thấy học viên đã nhận giáo án (cần ack từ máy chủ).
- BR-39: Playwright `tests/app/can-vung-co.spec.mjs` chưa viết (logic có `tests/test_can_vung_co.mjs`).
- Ngưỡng BR-32.4, BR-39, BR-40 là mặc định, chờ `kiem-chung-y-khoa` đối chiếu.

# Nợ dọn: tên PA còn trong mã và test

Cách duyệt PA đã bỏ ([Quyết định 0007](/decisions/0007-bo-pa-trien-khai-truc-tiep.md)); change
`drop-pa-flow` chỉ sửa tài liệu nên các chỗ dưới chưa đổi (đếm 04/12/2026). Khi dọn: đổi chú thích
`PA-xx` thành mã scenario / capability, tên file theo capability, giữ ánh xạ ở [Lịch sử PA](/product/lich-su-pa.md).

- `index.html`: 76 chú thích / tên khối nhắc `PA-xx` (ví dụ `/* BR-49.4 */`, `/* PA-19: … */`).
- `push-server/src/`: `sync.js` (4), `admin.js` (2), `index.js` (1), `dedupe.js` (1).
- Tên file test: `tests/test_hub_pa33b.mjs`, `tests/app/pa40.spec.mjs`; `tests/chay.sh` gọi `test_hub_pa33b.mjs`.
- Tiêu đề / chú thích test nhắc `PA-xx`: `tests/test_hub_sync.mjs` (4), `tests/app/hub.spec.mjs` (9),
  `tests/app/weekplan.spec.mjs` (3), `edge`, `notify`, `body`, `settings` (2 mỗi file), và 1 chỗ ở
  `chatluong-buoi`, `lichsu-hlv`, `misc`, `plan`, `progress`, `giaoan-hlv`, `theodoi-hlv`, `session`
  (`tests/app/`), `tests/helpers/notify.mjs`, 12 file `tests/test_*.mjs` (BR-39 … BR-50, dedupe).
- Mockup: `thiet-ke/pa22-mockup.html`, `thiet-ke/pa50-demo.html`.

# Yêu cầu đã bỏ (không có requirement trong openspec/specs)

| Mã | Nội dung | Bỏ ở |
|---|---|---|
| BR-12.4 | Chế độ HLV bật/tắt, "Tôi vẫn tự tập / Chỉ làm HLV" | [PA-38](/product/lich-su-pa.md) (thay bằng vai của máy) |
| BR-13 | Gửi & nhận giáo án bằng mã QR / Zalo / ảnh mã, link `#nhap=` | [PA-19](/product/lich-su-pa.md) (chỉ còn thông báo "mã kiểu cũ", giữ ở spec `tai-khoan`) |
| BR-14 | Đồng bộ qua Google Drive, mã `GAL1` | [PA-35](/product/lich-su-pa.md) |
| BR-15 | Sao lưu & khôi phục file, nhắc sao lưu | [PA-36](/product/lich-su-pa.md) |
| BR-17 | Báo cáo tháng (PNG, CSV) | [PA-14](/product/lich-su-pa.md) |
| BR-18, BR-11.6 | Chạy trong claude.ai: đồng bộ tài khoản Claude, thẻ lưu trữ | [PA-41](/product/lich-su-pa.md) |
| BR-21 | Tài khoản tên + mật khẩu qua Apps Script | [PA-35](/product/lich-su-pa.md) |
| BR-23 | Chia sẻ kết quả buổi với PT bằng link/QR | [PA-36](/product/lich-su-pa.md) |
| BR-24.4 (khôi phục), BR-24.5, BR-24.17 | Khôi phục bằng Face ID/passkey, khôi phục thủ công, chuyển học viên có sẵn | [PA-40](/product/lich-su-pa.md), [PA-41](/product/lich-su-pa.md) |
| BR-34.1 | Giáo án riêng của học viên gửi về máy HLV | [PA-46](/product/lich-su-pa.md) (giáo án một chiều) |
| BR-06.6 (phần) | Nhắc sao lưu định kỳ trong Việc cần làm | [PA-36](/product/lich-su-pa.md) |
| BR-20.2 (phần) | Đọc file sao lưu cũ | [PA-36](/product/lich-su-pa.md) |

Ghi chú: máy chủ vẫn còn đường passkey `/s/pk/*` ([PA-33b](/product/lich-su-pa.md)) dù app đã bỏ dùng (BR-27.5).
