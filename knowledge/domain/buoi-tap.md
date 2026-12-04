---
type: Domain Concept
title: Buổi tập
description: Một lần tập thật (Session) gồm các entry bài với set đã làm; đang tập nằm ở state.active.
tags: [domain, buoi-tap]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-buoi-tap
    resource: /openspec/specs/buoi-tap/spec.md
---

# Buổi tập

Buổi tập (Session) — trường ở [Trạng thái hồ sơ](/data/state-ho-so.md).

- Vòng đời: chưa tập → `startSession` (đang tập, `state.active`) → `finishSummary` → `saveSession` (vào `sessions`) → có thể `reopenSession` trong ngày hoặc ≤ 6 giờ; huỷ thì không lưu.
- **Set**: `{ kg, reps, dr?, ef? }`; `dr` = set drop 1..3; `ef` = chấm độ khó e/m/h/f (Dễ/Vừa/Sát/Hỏng). Chỉ set ✓ có rep > 0 được lưu.
- **Set khởi động** không phải set: lưu ở `entry.wu`, chỉ cộng vào [tổng tạ](/domain/tong-ta.md).
- **Buổi deload** (`deload: true`) không dùng cho gợi ý và không cập nhật mức đang tập — [Chu kỳ](/domain/chu-ky.md).
- `hubRev = finishedAt || startedAt` là "phiên bản" của buổi khi đồng bộ — [Đồng bộ](/domain/dong-bo.md).
- Kcal vận động ước tính theo MET (`sessKcal`) hoặc `kcalW` (số từ đồng hồ).

Hành vi kiểm thử được: `openspec/specs/buoi-tap/spec.md`.
