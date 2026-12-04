# Proposal

## Why

Luật giáo án mới (một nhóm cơ chính chỉ một bài mỗi ngày, bài thay thế cùng nhóm cơ chính) cần mỗi bài khai báo rõ nhóm cơ chính và nhóm cơ phụ. Hiện bài chỉ có `muscle` (nhóm lớn) và `zone` (vùng); vùng phụ chỉ được suy ra khi tính set quy đổi (`secOf`, `SECZ`), HLV không thấy và không sửa được. Khái niệm: [Bài tập](/knowledge/domain/bai-tap.md), [Vùng cơ](/knowledge/domain/vung-co.md).

Đây là change thứ nhất trong ba change (thứ tự: nhóm cơ → quy tắc giáo án → phương pháp tập và bảng khối lượng); hai change sau dựa vào trường `sec` và khái niệm "nhóm cơ chính" của change này.

## What Changes

- Bài có **nhóm cơ chính** (`muscle`, đúng một nhóm lớn như hiện nay) và **nhóm cơ phụ** (`sec`, 0–3 nhóm lớn, khác nhóm chính).
- Form Thêm/Sửa bài (máy HLV) có ô chọn nhóm cơ phụ; thẻ bài trong Lịch tập ghi "Chính: Ngực · Phụ: Vai, Tay sau". Máy HV chỉ xem.
- Bài thêm từ thư viện hình tự điền nhóm phụ theo dữ liệu thư viện (`sec`/`prim` thứ hai trở đi quy ra nhóm lớn); bài ghép tên hoặc gõ tên tự đoán từ `zone` (`secOf` qua `ZBIG`), HLV sửa được.
- Bài cũ chưa có `sec`: không chuyển đổi, nhóm phụ tính khi cần từ `zone`; ghi `sec` khi HLV sửa bài. `sec` nằm trong dữ liệu giáo án gửi sang học viên (`SYNC_STRUCT`).
- **Không đổi** cách tính set quy đổi (vùng chính 1, vùng phụ 0,5) và thanh cân vùng cơ.

## Capabilities

### New Capabilities
—

### Modified Capabilities
- `giao-an`: thêm requirement "Nhóm cơ chính và phụ của bài".

## Impact

- **Vai**: HLV soạn và sửa; HV (và máy chưa vai) chỉ đọc; không đổi quyền hiện có.
- **Offline / máy chủ**: không đổi `push-server/`. Trường `sec` đi theo giáo án `plan@hlv` như các trường bài khác; app cũ bỏ qua trường lạ.
- **Dữ liệu cũ**: không chuyển đổi, không cờ mig; trường tuỳ chọn, không tăng `v`. Cần test "mở dữ liệu bản cũ".
- **Cache**: tăng `CACHE` trong `sw.js`.

## Ngoài phạm vi

- Không thêm luật cảnh báo (change `add-quy-tac-giao-an-theo-nhom-co`) và không đổi phương pháp tập (change `add-phuong-phap-tap-va-bang-khoi-luong`).
- Không đổi danh sách 13 nhóm cơ (`MUSCLES`) hay bảng `ZONES`.
- Nhóm cơ chính vẫn là một nhóm; bài có hai nhóm chính ngang nhau (ví dụ squat) chọn nhóm đầu làm chính, nhóm kia vào phụ.
