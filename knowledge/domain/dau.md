---
type: Domain Concept
title: Đau và chấn thương
description: Bản ghi đau theo 9 vùng cơ thể và 3 mức, ảnh hưởng gợi ý tạ và bài trong buổi.
tags: [domain, dau]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-dau
    resource: /openspec/specs/dau/spec.md
---

# Đau và chấn thương

- `state.pains = [{ id, area, level: 1|2|3, since, note, resolvedAt }]`; `PAIN_AREAS` 9 vùng, `PAIN_LV` Nhẹ 1–3 / Vừa 4–6 / Nặng 7–10.
- Bài bị ảnh hưởng: theo nhóm cơ và từ khoá tên bài.
- Nhẹ: giảm ~20% (`floor(kg × 0,8 / step) × step`; gặp deload lấy 80% mức gốc, không nhân dồn). Vừa/Nặng: bỏ bài khi bắt đầu buổi. Hết đau ≤ 21 ngày: quay lại ~80%.
- Khác [báo cơ chưa phục hồi](/domain/hoi-phuc.md) (đau cơ sau tập, chỉ để HLV biết).
- Con số chờ `kiem-chung-y-khoa`.

Hành vi kiểm thử được: `openspec/specs/dau/spec.md`.
