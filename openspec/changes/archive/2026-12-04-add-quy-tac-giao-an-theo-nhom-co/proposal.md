# Proposal

## Why

HLV soạn giáo án hoàn toàn bằng tay nên dễ có ngày quá ít bài, quá dài hoặc dồn gần hết bài vào một nhóm cơ, và bài thay thế có thể thuộc nhóm cơ khác với bài chính. App đã có cảnh báo cân vùng cơ (BR-39) nhưng chưa nhắc về số bài mỗi ngày, số bài cùng nhóm cơ chính, hay nhắc HLV khi giáo án đã gửi cho học viên đang sai luật. Khái niệm: [Giáo án](/knowledge/domain/giao-an.md), [Vùng cơ](/knowledge/domain/vung-co.md), [Hướng dữ liệu](/knowledge/domain/huong-du-lieu.md).

Ngưỡng trong change này **theo kết quả đối chiếu y khoa** (agent `kiem-chung-y-khoa`, tra mạng ngày 04/12/2026), không theo bản nháp đầu "5–6 bài" và "không 2 bài cùng nhóm cơ": nguồn không ủng hộ hai luật đó. Chi tiết và độ tin cậy ở `design.md`.

Change này **độc lập** với `add-nhom-co-chinh-phu-cho-bai` và `add-phuong-phap-tap-va-bang-khoi-luong` (chỉ dùng `muscle` hiện có làm nhóm cơ chính).

## What Changes

- **Gợi ý giáo án theo ngày** (nhắc mềm, không chặn, chỉ máy HLV thấy): ngày có **ít hơn 3 bài** ("buổi hơi ít"), **nhiều hơn 8 bài** ("buổi dài, khó giữ chất lượng"), hoặc **từ 4 bài trở lên cùng nhóm cơ chính** ("dồn một nhóm cơ"). Bài thay thế không tính vào số bài; ngày chưa có bài không nhắc.
- **Bài thay thế cùng nhóm cơ chính**: bộ chọn bài thay thế chỉ gợi ý bài thư viện cùng nhóm cơ chính (ưu tiên cùng vùng và cùng kiểu động tác); chọn bài khác nhóm vẫn lưu được kèm lời nhắc.
- **Nhắc HLV một lần**: khi giáo án sắp gửi cho học viên mà có gợi ý chưa từng báo, app giữ bản gửi, báo HLV một lần (xem, sửa hoặc **Vẫn gửi**); đã báo rồi thì lần sau gửi bình thường kể cả còn sai luật. Giáo án đã gửi mà đang sai luật được nhắc một lần ở Phòng HLV (Việc cần làm), không giữ gì lại.
- Lời nhắc dùng chữ "gợi ý", ghi là gợi ý của app, không phải khuyến nghị chính thức; trang Căn cứ ghi rõ nguồn nào đã xác nhận và nguồn nào chưa.
- **Không đổi** cảnh báo cân vùng cơ (trần set, dồn vùng, gần trùng) và không đổi ngưỡng kiểm tra tuần.

## Capabilities

### New Capabilities
—

### Modified Capabilities
- `giao-an`: thêm "Gợi ý giáo án theo ngày"; sửa "Bài thay thế" (cùng nhóm cơ chính).
- `hlv`: thêm "Nhắc HLV về giáo án sai luật" (Việc cần làm ở Phòng HLV và hộp nhắc trước khi gửi).
- `sync`: thêm "Giữ bản gửi khi giáo án có gợi ý chưa báo".

## Impact

- **Vai**: HLV thấy gợi ý và hộp nhắc; HV và máy chưa vai không thấy gợi ý (giáo án khoá).
- **Offline / máy chủ**: gợi ý tính trên máy, không cần mạng. Việc giữ bản gửi chỉ làm chậm `plan@hlv` tới khi HLV báo xong; học viên đang offline không bị ảnh hưởng. Không đổi `push-server/`.
- **Dữ liệu cũ**: không chuyển đổi, không cờ mig. Thêm `settings.ruleSeen: string[]` (chữ ký gợi ý đã báo, theo hồ sơ, không đồng bộ); thiếu thì coi là rỗng. Giáo án cũ sai luật được nhắc một lần ở Phòng HLV.
- **Cache**: tăng `CACHE` trong `sw.js`.
- **Y khoa**: con số 3 / 8 / 4 là suy luận từ khối lượng set, độ tin cậy thấp–trung bình; xem `design.md`.

## Ngoài phạm vi

- Không chặn lưu, không chặn gửi (HLV luôn gửi được).
- Không nhắc tổng set mỗi tuần mỗi nhóm cơ (nguồn khuyến nghị khoảng 10 set/tuần, đang là ngưỡng "ít" 4 set/tuần của BR-39); để dành cho một change riêng nếu chủ repo muốn.
- Không đổi nhóm cơ phụ (change `add-nhom-co-chinh-phu-cho-bai`) và phương pháp tập (change `add-phuong-phap-tap-va-bang-khoi-luong`).
- Không gửi thông báo đẩy cho HLV; nhắc chỉ hiện trong app.
