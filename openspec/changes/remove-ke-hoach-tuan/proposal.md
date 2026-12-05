# Proposal

## Why

App đang gợi ý lên tạ **theo lịch tuần**: đầu tuần tự mở bảng "Kế hoạch tuần" để duyệt mức tạ, lời gợi ý ghi "Tuần này lên … / Tuần sau lên …", cổng 6 ngày coi mỗi tuần là một lần tăng, và "Lộ trình tăng tạ 8 tuần tới" giả định tuần nào cũng lên tạ. Chủ repo đánh giá việc tăng tạ mỗi tuần là phi lý (05/12/2026): sức mạnh không tăng đều theo lịch, nhất là với người đã tập lâu; tạ chỉ nên lên khi cơ thể cho thấy đã sẵn sàng (đủ rep, đủ số buổi), không phải vì đã sang tuần mới.

Chủ repo chọn phương án "Gỡ cả 3, đổi cách tăng" (05/12/2026). Khái niệm: [Gợi ý mức tạ](/knowledge/domain/goi-y-ta.md), [Chu kỳ & deload](/knowledge/domain/chu-ky.md).

## What Changes

- **Gỡ Kế hoạch tuần** (`ke-hoach-tuan`, cả capability): bảng 3 bước tự mở đầu tuần, banner/thẻ "Kế hoạch tuần … chưa duyệt / đã duyệt" ở Trang chủ và Việc cần làm, mức tạ "ĐÃ DUYỆT" ghi đè gợi ý, chế độ "Ưu tiên 1 nhóm cơ" (đưa bài lên đầu buổi, thêm bài), nút "Deload" trong kế hoạch.
- **Phòng HLV**: bỏ việc "Duyệt kế hoạch tuần cho …", ô "đã duyệt kế hoạch tuần" ở tổng quan và chip "Tuần này: …" trên thẻ học viên.
- **Gỡ Lộ trình 8 tuần** ở bảng chi tiết bài (Tiến độ) và trong form sửa bài, cùng dòng "dự kiến tuần đạt mục tiêu". Mục tiêu kg của bài vẫn giữ và vẫn hiện.
- **Đổi cách gợi ý lên tạ sang tăng theo rep (double progression), là cách duy nhất**: mỗi bài tập trong khoảng rep tối thiểu–tối đa (mặc định 8–12); giữ mức tạ và cố thêm rep mỗi buổi; khi **mọi set đạt rep tối đa ở 2 buổi liền** thì gợi ý lên 1 mức tăng (rep quay về khoảng tối thiểu). Không còn cổng 6 ngày, không còn chữ "tuần này / tuần sau lên". Luật GIẢM (chững 3 buổi, dưới rep tối thiểu 2 buổi), Hỏng rep, đau, khoá HLV, mức tăng theo chuẩn và bảng khối lượng máy giữ nguyên.
- Form sửa bài luôn hiện ô **Rep tối đa** (trước chỉ hiện ở chế độ tăng theo rep).
- **Giữ nguyên**: chu kỳ deload tự động mỗi 6 tuần (chip "Tuần x/6", banner tuần deload, "Xong deload"), thẻ "Kiểm tra giáo án tuần" (cân vùng cơ, không gợi ý mức tạ), nhắc tối Chủ nhật nhập số đo.

## Capabilities

### New Capabilities
—

### Modified Capabilities
- `ke-hoach-tuan`: REMOVED toàn bộ requirement (gỡ capability).
- `goi-y-ta`: REMOVED "Tăng theo tuần", "Lộ trình"; MODIFIED "Tăng theo rep" thành cách mặc định duy nhất; bỏ phần kế hoạch tuần trong Purpose và "Mức tăng theo chuẩn".
- `trang-chu`, `hlv`, `tien-do`, `giao-an`: bỏ các scenario nhắc kế hoạch tuần / lộ trình; form bài luôn có Rep tối đa.
- `du-lieu-cu`: thêm scenario mở dữ liệu cũ có `weekPlans` / `progMode: 'linear'`.

## Impact

- **Vai**: HLV và HV như nhau. Gợi ý tính trên máy, không cần mạng.
- **Dữ liệu cũ**: một bước chuyển (cờ `mig32`): `progMode` về `double`, bỏ `weekPlans`, `wpSkip`. Lịch sử buổi giữ nguyên; buổi cũ ghi `focus` vẫn mở được. Bài cũ thiếu `repMax` đã được bù 12 (BR-20.1). Test "mở dữ liệu bản cũ" kèm theo.
- **Đổi cảm nhận**: bài đang ở mức "đạt 3×10" sẽ chưa được gợi ý lên ngay; app gợi ý thêm rep tới 12 trước. Ai đang muốn lên nhanh vẫn tự sửa "Mức tạ đang tập" được như cũ.
- **Đồng bộ / máy chủ**: `weekPlans` không đồng bộ; không đổi `push-server/`.
- **Test**: xoá `tests/app/weekplan.spec.mjs`, test lộ trình và kế hoạch tuần trong các spec Playwright khác, dữ liệu giả `weekPlans` trong `tests/helpers/data.mjs` (giữ test migration). Playwright không chạy trên cloud — báo cáo sẽ ghi rõ phần này.
- **Y khoa**: luật double progression (khoảng 8–12, 2 buổi liền đạt rep tối đa) đưa qua `kiem-chung-y-khoa` ở bước design.
- **Cache**: tăng `CACHE` trong `sw.js`.

## Ngoài phạm vi

- Không đổi chu kỳ deload, mức tăng theo chuẩn, luật đau, khoá HLV.
- Không đổi thẻ "Kiểm tra giáo án tuần" và cảnh báo cân vùng cơ.
- Không thêm lại chế độ "Ưu tiên nhóm cơ" ở chỗ khác.
