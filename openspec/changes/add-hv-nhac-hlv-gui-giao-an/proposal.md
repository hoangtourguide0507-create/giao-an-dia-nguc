# Proposal

## Why

Học viên vừa nối thẻ `GAV1` mà HLV chưa gửi giáo án chỉ thấy "Chờ HLV gửi giáo án" và không làm gì được: máy HV không tự soạn giáo án, nên nếu HLV quên thì học viên phải nhắn tin ngoài app. Khái niệm: [Vai của máy](/knowledge/domain/vai-may.md), [Hướng dữ liệu](/knowledge/domain/huong-du-lieu.md), [Thông báo](/knowledge/domain/thong-bao.md).

## What Changes

- Màn "Chờ HLV gửi giáo án" của máy **HV** có nút **Nhắc HLV gửi giáo án**. Bấm một lần thì ghi "Đã nhắc HLV lúc hh:mm" và khoá nút 12 giờ.
- Lời nhắc đi qua máy chủ đồng bộ bằng loại bản ghi mới `xin@hv` (id cố định `xin`, một chiều HV → HLV). Máy HLV nhận Web Push "<tên> đang chờ giáo án" và có mục trong **Việc cần làm** ở Phòng HLV, chạm mở hồ sơ học viên.
- Mục nhắc tự biến mất khi HLV gửi giáo án có ít nhất một ngày tập cho học viên đó.
- Mất mạng thì lời nhắc giữ lại và gửi khi có mạng, tối đa một lần mỗi 12 giờ.
- Máy chủ `push-server/` thêm loại bản ghi và thông báo; **triển khai Worker trước khi đẩy `main`**. Worker cũ từ chối loại lạ thì app giữ lời nhắc và thử lại sau, không báo lỗi.

## Capabilities

### New Capabilities
—

### Modified Capabilities
- `giao-an`: thêm "Học viên nhắc HLV gửi giáo án".
- `sync`: thêm "Lời nhắc xin giáo án".
- `thong-bao`: thêm "Thông báo học viên xin giáo án".
- `hlv`: thêm "Việc cần làm: học viên đang chờ giáo án".

## Impact

- **Vai**: HV (có nút, không đổi quyền sửa giáo án); HLV (nhận thông báo và Việc cần làm); máy chưa vai không có HLV để nhắc nên không có nút, vẫn chỉ có Quét QR.
- **Offline / máy chủ**: cần máy chủ để lời nhắc tới HLV. Không có mạng thì nút ghi "Sẽ gửi khi có mạng". Lời nhắc không chặn việc tập hay xem lịch sử.
- **Dữ liệu cũ**: không chuyển đổi, không cờ mig. Máy HV thêm `settings.askAt` và `askPending` (thiếu thì coi là chưa nhắc); máy HLV lưu `planAsk` theo hồ sơ học viên. Trường tuỳ chọn, không tăng `v`.
- **Máy chủ**: `push-server/src/sync.js` thêm `xin@hv` vào các kiểm tra loại bản ghi và điều kiện thông báo; test `tests/test_hub_sync.mjs`; `HUONG-DAN.md` ghi "triển khai Worker trước".
- **Cache**: tăng `CACHE` trong `sw.js`.

## Ngoài phạm vi

- Không tự soạn hay đề xuất giáo án cho HLV; không gửi lời nhắn tuỳ ý (chỉ một lời nhắc cố định).
- Không nhắc lại tự động; học viên bấm tay, tối đa 12 giờ một lần.
- Không đổi quyền sửa giáo án của HV (xem change đã lưu trữ `change-may-chua-vai-bam-giao-an-hlv`).
- Không thêm kênh ngoài app (SMS, email).

## Giả định (chủ repo có thể đổi khi duyệt)

- Giới hạn 12 giờ giữa hai lần nhắc, kiểm cả phía học viên lẫn máy chủ (máy chủ không phát thông báo nếu bản ghi trước dưới 12 giờ).
- Thông báo tới HLV dùng chung công tắc thông báo dữ liệu mới hiện có (`nSync`, nhãn "Học viên tập xong" trên máy HLV), không thêm công tắc mới.
