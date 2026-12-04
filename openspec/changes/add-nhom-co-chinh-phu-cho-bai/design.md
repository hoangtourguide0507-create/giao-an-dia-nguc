# Design

## Context

`muscle` (13 nhóm, `MUSCLES`) là nhóm chính; `zone` (`ZONES`, `zoneOf`, `guessZone`) là vùng chi tiết; `secOf(ex)` trả vùng phụ theo `SECZ` (bài cô lập không có), và `ZBIG[vùng]` quy vùng về nhóm lớn. Thư viện hình `EXDB` có `prim`/`sec` (tên Anh, `MUS_VI` dịch).

## Goals / Non-Goals

**Goals:** nhóm phụ là dữ liệu tường minh, HLV sửa được, hiển thị rõ; không đổi cách tính set.
**Non-Goals:** luật cảnh báo, phương pháp tập, đổi danh sách nhóm cơ.

## Decisions

1. **Thêm trường tuỳ chọn `sec: string[]`** vào Exercise, không tăng `v`. Hàm thuần `secGroups(ex)`: `ex.sec` nếu có, ngược lại gom `secOf(ex).map(z => ZBIG[z])` bỏ trùng và bỏ `ex.muscle`; bài `type === 'iso'` trả `[]`.
2. **Không migration**: bài cũ suy ra khi cần; chỉ ghi `sec` khi HLV lưu form. Thay cho cờ mig, test "mở dữ liệu bản cũ".
3. **Thư viện**: khi thêm từ `LIB2`/`EXDB`, `sec` = nhóm lớn của `sec` thư viện cộng `prim` thứ hai trở đi, bỏ nhóm chính, tối đa 3. Bài ghép tên và gõ tên dùng `secGroups` từ `zone` đoán.
4. **Đồng bộ**: thêm `'sec'` vào `SYNC_STRUCT`; chuẩn hoá khi nhận (`normEx`/`cStr` tương đương) giới hạn 3 phần tử thuộc `MUSCLES`. Không đổi `push-server/`.
5. **Giao diện**: ô "Nhóm cơ phụ" là hàng chip chọn nhiều (tối đa 3) dưới ô nhóm cơ chính trong form bài; chỉ hiện khi không `planLocked()`. Thẻ bài và bảng Mức tạ chỉ đọc hiện dòng chính/phụ.
6. **Cache**: `sw.js` tăng `CACHE`.

## Risks / Trade-offs

- Nhóm phụ suy ra từ `SECZ` có thể không khớp ý HLV: HLV sửa được và thấy ngay trên thẻ bài.
- Bài hai nhóm chính ngang nhau chỉ có một nhóm chính; ảnh hưởng luật "một bài mỗi nhóm chính" ở change sau (đã ghi ngoài phạm vi).
