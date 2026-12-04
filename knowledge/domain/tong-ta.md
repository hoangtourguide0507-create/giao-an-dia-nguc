---
type: Domain Concept
title: Tổng tạ và so sánh kỳ
description: Tấn tạ = Σ kg × rep (tạ đơn ×2, drop và khởi động tính), và cách so kỳ này với kỳ trước.
tags: [domain, tien-do]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-tien-do
    resource: /openspec/specs/tien-do/spec.md
---

# Tổng tạ và so sánh kỳ

- `sessStats(s).vol = Σ mul(en) × (Σ kg × rep của set chính + drop + khởi động)`; `mul` = 2 với tạ đơn ghi mỗi tay, 0 với máy trợ lực.
- `periodStats` theo tuần/tháng; `comparePeriod` so **cùng khoảng ngày** (kỳ đang chạy) hoặc cả kỳ (kỳ đã qua), tháng khác độ dài thì quy đổi `scale`.
- `strengthCompare`: chỉ bài chung hai kỳ (gộp theo ô `slotKeyOf`), trung bình theo buổi, % lệch từng bài rồi trung bình đều. Khởi động không vào đây.
- Kỷ lục: 1RM Epley `kg × (1 + rep / 30)` vượt lịch sử + 0,01.

Hành vi kiểm thử được: `openspec/specs/tien-do/spec.md`.
