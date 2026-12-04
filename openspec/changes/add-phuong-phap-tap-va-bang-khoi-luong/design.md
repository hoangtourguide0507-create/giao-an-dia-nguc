# Design

## Context

Làm tròn và bước tạ hiện đi qua `ex.step`: `roundStep(v, step)`, `incFor(ex, W)` (tạ đơn +2 kg), `warmSets(ex, W, kind)` (làm tròn theo `step`), `suggestBase` / `suggest` và lộ trình 8 tuần. Nấc tạ đơn 2 kg đặt khi thêm bài (`isDb`, ghép tên). Đồng bộ dữ liệu học viên → HLV có sẵn các loại `do@hv`, `anh@hv`, `ho-so@hv` (`CT_KIND`, `ctApply`, `ctBox`, `ctNeed`; máy chủ `CT_KINDS` trong `push-server/src/sync.js`).

## Goals / Non-Goals

**Goals:** bảng khối lượng thật theo máy học viên; gợi ý và khởi động bám bảng; đồng bộ máy tập qua máy chủ; bài cũ không đổi.
**Non-Goals:** đổi quy tắc tăng tạ, kho máy chung, đồng bộ ngược từ HLV.

## Decisions

1. **Dữ liệu bài**: thêm tuỳ chọn `method: 'may'|'ta-tay'|'khac'` và `mname` (tên loại máy HLV nhập). Thiếu `method` = bài cũ, đi nhánh hiện tại. Thêm `method` vào `SYNC_STRUCT`.
2. **Dữ liệu học viên (trong state hồ sơ)**: `machines: [{ id, name, kind: 'may'|'ta-tay', mode: 'bang'|'tu-do', rungs?: number[] (sắp tăng, > 0, không trùng, tối đa 60 mức), u }]` và `machinePick: { [exId]: machineId }`. Hai trường ngoài `SYNC_STRUCT` nên giáo án HLV gửi về không ghi đè (`plan@hlv` chỉ thay `days`); xoá máy dọn `machinePick` trỏ tới nó. Lưu ở IndexedDB cùng state (`kv state`), không dùng localStorage (theo quyết định 0001 và bối cảnh dự án).
3. **Hàm thuần mới** (đặt cạnh `roundStep`): `rungsOf(ex)` trả bảng của máy đang chọn nếu `mode === 'bang'`, ngược lại `null`; `snapRung(rungs, v)` mức gần nhất (hoà thì mức thấp); `nextRung(rungs, v)` / `prevRung(rungs, v)`. Tạ tay mặc định `defaultDbRungs()` = 2,5 … 50 bước 2,5.
4. **Bám bảng chỉ khi có `rungsOf(ex)`**: `incFor` trả khoảng cách tới `nextRung` (tối thiểu một mức), không áp trần 10% vì mức đã là nấc nhỏ nhất thực có (ghi lý do trong spec); `warmSets` làm tròn từng set bằng `snapRung`, loại trùng và ≥ mức làm việc, mức dưới mức nhỏ nhất ghi "Nhẹ nhất"; `suggest*`, lộ trình và kế hoạch tuần gọi cùng hàm làm tròn nên không phân nhánh thêm. Bài không có bảng giữ nguyên toàn bộ đường cũ (`roundStep`).
5. **Nhập tay**: `manualOverride(ex, H)` và số kg ghi trong set không đi qua `snapRung`; chỉ gợi ý kế tiếp mới làm tròn.
6. **Nấc tạ đơn mới**: bài mới có `isDb` đặt `step = 2.5` (thay 2); `incFor` không sửa vì `roundStep(2, 2.5)` ra 2,5. Giáo án mẫu `TPLS` đổi nấc tạ đơn sang 2,5; bài đã lưu giữ nấc cũ.
7. **Đồng bộ (`push-server/`)**: `CT_KINDS` thêm `may@hv` (mỗi máy một bản ghi `id = machine.id`) và `may-chon@hv` (bản ghi chung, `id` cố định `may-chon`, như `ho-so@hv`). Kiểm kích thước và số bản ghi như `do@hv`. **Thứ tự triển khai: Worker trước, rồi đẩy `main`**; app mới gặp Worker cũ nhận 400/403 thì giữ bản chưa gửi và thử lại sau (không báo lỗi); app cũ không gửi loại này. Phía app: thêm hai loại vào `CT_KIND`, `ctApply` ghi `machines`/`machinePick` (bản mới hơn theo `u`/`t` thắng), `ctGone` cho xoá máy, `ctNeed` cho máy mới.
8. **Giao diện**: bảng "Máy tập" mở từ thẻ bài (hàng chọn máy ở bảng Mức tạ, vì HV không sửa bài) và từ Tài khoản; HLV chỉ thấy tên máy. Form bài của HLV thêm hàng chọn phương pháp.
9. **Cache**: `sw.js` tăng `CACHE`.

## Risks / Trade-offs

- Bảng cố định làm gợi ý bước nhảy lớn (máy stack 10 kg): chấp nhận vì khớp phòng tập; người dùng gõ tay thoát được.
- Mức tạ lịch sử không nằm trong bảng mới đổi: gợi ý làm tròn về mức gần nhất, lịch sử giữ nguyên.
- Worker cũ chưa triển khai: dữ liệu máy chỉ nằm trên máy tới khi Worker mới có; không mất dữ liệu.
- Số liệu nấc 2,5 kg, 4,5 kg, 5 kg là thực hành, không có khảo sát chính thức: bảng luôn sửa được.
