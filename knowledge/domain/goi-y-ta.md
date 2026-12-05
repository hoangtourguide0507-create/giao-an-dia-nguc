---
type: Domain Concept
title: Gợi ý mức tạ
description: Cách app chọn mức kg (và nhãn) cho từng bài mỗi buổi từ lịch sử, khoảng rep, chu kỳ, đau và khoá HLV.
tags: [domain, goi-y-ta]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-goi-y-ta
    resource: /openspec/specs/goi-y-ta/spec.md
---

# Gợi ý mức tạ

Chuỗi tính: `suggest(ex)` = `suggestRaw` (khoá HLV, thêm "kg/tay" ( `suggestP` )); `suggestP` = điều chỉnh theo [đau](/domain/dau.md) ( `suggestBase` ); `suggestBase` chọn: chưa có lịch sử / mức sửa tay mới hơn → BẮT ĐẦU/BUỔI ĐẦU; tuần deload → 90% W; bài không tạ → `suggestBw`; máy trợ lực → `suggestAssist`; còn lại → `suggestDouble` (tăng theo rep, cách duy nhất từ [0011](/decisions/0011-bo-ke-hoach-tuan-tang-theo-rep.md)). Khoá HLV (`holdOf`) đổi "tăng" thành "giữ".

- **W** = kg cao nhất buổi gần nhất không deload.
- **Đạt** = mọi set ở ≥ W đạt rep tối đa (mặc định 12); đạt 2 buổi liền thì tăng 1 mức, không có cổng theo tuần; buổi gần nhất có set Hỏng thì giữ thêm 1 buổi.
- **Mức tăng** `incFor(ex, W)` theo 2-for-2 NSCA: thân trên +2,5; tạ đơn +2/tay; thân dưới +5 (≥ 40 kg) hoặc +2,5; cô lập +2 (≥ 20 kg) hoặc +1; trần 10% làm tròn xuống theo nấc, tối thiểu 1 nấc.
- `label` trong kết quả giữ chữ in hoa cũ (TĂNG TẠ, GIỮ…) cho tương thích; giao diện dùng nhãn ngắn `sgShort`.

## Bảng khối lượng của máy

Học viên thêm máy tập (`state.machines`: `{ id, name, kind: 'may'|'ta-tay', mode: 'bang'|'tu-do', rungs?, u }`) và chọn máy cho bài (`state.machinePick[exId]`, `machinePickU`). Bảng cố định (`rungsOf`) thì `incFor`, `suggest*`, `warmSets`, set drop và nút +/− trong buổi chỉ đi trên các mức của bảng (`snapRung`, `nextRung`, `prevRung`; hoà thì mức thấp); số học viên gõ tay giữ nguyên. Bảng tự do hoặc chưa chọn máy: nấc nhỏ `ex.step` như cũ. Tạ tay chưa chọn máy dùng `DB_RUNGS` 2,5 … 50 kg; nấc tạ đơn bài mới 2,5 kg. Nấc 2,5/4,5/5 kg là thực hành, chưa có nguồn khảo sát, nên bảng luôn sửa được ([0010](/decisions/0010-bang-khoi-luong-may-tap.md)).

Hành vi kiểm thử được: `openspec/specs/goi-y-ta/spec.md`.
