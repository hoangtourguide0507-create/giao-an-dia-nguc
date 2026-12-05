# Design

## Context

Gợi ý mức tạ có hai lớp theo tuần: `suggestLinear` (cổng 6 ngày, chữ "tuần này / tuần sau") và Kế hoạch tuần (`weekPlans` ghi đè `suggest`). Lộ trình `roadmap` mô phỏng mỗi tuần một lần tăng. `suggestDouble` (tăng theo rep) đã có sẵn từ BR-05.3 nhưng bị `mig29` ép về `linear`. Quyết định: [0011](/knowledge/decisions/0011-bo-ke-hoach-tuan-tang-theo-rep.md).

## Decisions

1. **`suggestBase` luôn gọi `suggestDouble`**; xoá `suggestLinear`, `PACE`, `roadmap`, `roadHtml`, `draftRoad`. `suggest(ex)` chỉ còn là `suggestRaw(ex)` (khoá HLV + "kg/tay").
2. **Hỏng rep trong tăng theo rep**: thêm luật đầu `suggestDouble` — buổi gần nhất đạt rep tối đa mọi set nhưng có set (không phải drop) `ef === 'f'` thì GIỮ, `failHold: true` (chip "lần trước có set hỏng rep" dùng lại).
3. **Lời gợi ý**: nhánh BẮT ĐẦU ghi khoảng `repMin–repMax` và điều kiện "2 buổi liền"; không còn chữ "tuần này / tuần sau lên".
4. **Deload**: `isDeload = isDeloadCycle` (chỉ theo chu kỳ). Banner deload, chip "Tuần x/6" giữ nguyên.
5. **Gỡ giao diện**: `wpBanner`, `weekPlanSheet`, `wpBuild`, `wpKg`, `maybeWeekPlan`, handler `wp-*`, `coach-plan`, CSS `.wp*` (giữ `.wpkeep` vì khối thu gọn khác dùng), CSS `.road`. Phòng HLV: ô "đã duyệt kế hoạch tuần" đổi thành "bài nên lên tạ" (`T.ups` sẵn có); bỏ việc "Duyệt kế hoạch tuần", chip "Tuần này: …".
6. **Ưu tiên nhóm cơ**: bỏ `focusOf`, `FOCUS_GROUPS`, `inFocus`; buổi mới không còn trường `focus`; sắp bài trong buổi đang tập chỉ theo thứ tự giáo án. Buổi cũ có `focus` vẫn đọc được (`cleanPkg` giữ).
7. **Form bài**: ô Rep tối đa luôn hiện (trước chỉ khi `progMode === 'double'`); lưu như cũ (`repMax ≥ repTarget`).
8. **Dữ liệu cũ**: `mig29` chỉ còn đổi tốc độ Thận trọng → Chuẩn; `mig32` (trong `loadState` và `normState`) đặt `progMode: 'double'`, xoá `weekPlans`, `wpSkip`, cờ `mig32`. `freshState` mặc định `progMode: 'double'`.

## Y khoa

Không thêm con số mới: khoảng 8–12 rep, "2 buổi liền đạt rep tối đa" và mức tăng 2-for-2 đã có trong spec `goi-y-ta` (BR-05.3, BR-44.2). Double progression là cách tăng tải được dùng phổ biến cho tập phì đại; giữ nguyên luật GIẢM hiện có.

## Risks

- Người đang quen lên tạ mỗi tuần sẽ thấy app "chậm" hơn: chấp nhận, đúng ý chủ repo.
- Test Playwright chưa sửa (môi trường cloud) — VD-37.
