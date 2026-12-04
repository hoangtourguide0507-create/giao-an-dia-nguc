---
type: Domain Concept
title: Bài tập
description: Một bài trong giáo án với mức tạ, nấc, số set, rep, nghỉ, kiểu bài, vùng cơ và lịch sử riêng.
tags: [domain, giao-an]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-giao-an
    resource: /openspec/specs/giao-an/spec.md
---

# Bài tập

Bài tập (Exercise) — trường đầy đủ ở [Trạng thái hồ sơ](/data/state-ho-so.md).

- **Kiểu bài** `type`: `lower` (bài lớn chân/hông), `upper` (bài lớn thân trên), `iso` (cô lập); quyết định nghỉ tự động, bậc khởi động, mức tăng.
- **Nấc tạ** `step`: tạ đơn 2 kg/tay, tạ đòn/máy/cáp 2,5 kg, cô lập/không tạ 1 kg; dùng để làm tròn (`roundStep`). Mức tăng khi lên tạ là `incFor` (khác nấc) — [Gợi ý mức tạ](/domain/goi-y-ta.md).
- **Mức đang tập** `currentKg` + `kgSetAt` (sửa tay, ưu tiên hơn buổi cũ hơn).
- **Nhóm cơ** `muscle` (13 nhóm, `MUSCLES`) và **vùng cơ** `zone` (chi tiết hơn, `ZONES`) — [Vùng cơ](/domain/vung-co.md). `zone === undefined` nghĩa là người dùng chưa chọn; `null` là đã chọn "không vùng".
- **Nhóm cơ chính/phụ**: chính là `muscle`; phụ là `sec` (0–3 nhóm lớn, tuỳ chọn; thiếu thì suy ra từ vùng phụ `secOf` qua `ZBIG`, hàm `secGroups`).
- **Phương pháp tập** `method`: `may` (kèm `mname`, tên loại máy) · `ta-tay` · `khac`; thiếu = bài cũ, chạy như trước. Máy thật của học viên và bảng khối lượng: [Bảng khối lượng](/domain/goi-y-ta.md).
- **Góc** `angle`: mỗi góc là một bài riêng.
- **Tạ đơn** `each`: ghi kg mỗi tay, khối lượng nhân 2.
- **Kiểu tải** (`loadMode`): kg / load / bw / assist / time — [Kiểu tải](/domain/kieu-tai.md).
- Trường HLV: `hold` (khoá mức tạ), `hlvNote` (≤ 300 ký tự).

Hành vi kiểm thử được: `openspec/specs/giao-an/spec.md`.
