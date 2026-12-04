---
type: Domain Concept
title: Độ hồi phục nhóm cơ
description: Mức sẵn sàng của từng nhóm cơ tính từ lần tập gần nhất có ≥ 2 set, cần 72 giờ (nhóm lớn) hoặc 48 giờ.
tags: [domain, hoi-phuc]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-hoi-phuc
    resource: /openspec/specs/hoi-phuc/spec.md
---

# Độ hồi phục nhóm cơ

- `muscleLoad()`: thời điểm gần nhất mỗi nhóm cơ có ≥ 2 set (gồm drop, không gồm khởi động). `readiness = min(1, giờ đã qua / (72 | 48))`.
- Nhóm lớn 72 giờ: Ngực, Lưng, Đùi trước, Đùi sau, Mông; nhóm khác 48 giờ; "Khác" không tính.
- `recOf(x)`: bài nhóm Lưng vùng Lưng dưới (gập hông) tính cho `HINGE_TO = [Đùi sau, Mông]`.
- Ngưỡng: Sẵn sàng ≥ 95%, Gần đủ ≥ 66%, còn lại Đang hồi phục.
- `recommend()` chấm điểm ngày tập: `0,6·rd + 0,25·need + 0,15·stale − 0,5·[rd < 0,66] − 0,6·pf`.
- `legFold` gộp các nhóm chân thành "Chân" ở phần tóm tắt.
- **Báo cơ chưa phục hồi** (`musclePain`) là thông tin cho HLV, không đổi các con số trên; khác [Đau](/domain/dau.md).
- Ngưỡng chờ đối chiếu chuyên môn (`kiem-chung-y-khoa`).

Hành vi kiểm thử được: `openspec/specs/hoi-phuc/spec.md`.
