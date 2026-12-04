---
type: Domain Concept
title: Vùng cơ
description: Phân chia chi tiết dưới nhóm cơ (ngực trên/giữa/dưới, 3 đầu vai…) dùng cho cân vùng cơ, vùng còn thiếu và kiểm tra tuần.
tags: [domain, can-vung-co]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-can-vung-co
    resource: /openspec/specs/can-vung-co/spec.md
---

# Vùng cơ

- `ZONES`: 12 nhóm lớn → vùng; `guessZone(name)` đoán từ tên (`ZRULES`, regex Việt/Anh); `ZBIG[vùng]` → nhóm.
- **Set quy đổi**: vùng chính 1, vùng phụ 0,5 (`SECZ`, `secOf`); bài cô lập không có vùng phụ.
- `dayLoad`, `dayBalance` (cảnh báo cap/stack/dup), `missingZones`, `variantsOf` (biến thể) — lõi thuần, test `tests/test_can_vung_co.mjs`.
- Trần set mỗi nhóm trong một ngày: `balCap` 11/14/16/0 (Tắt), mặc định 14.
- Kiểm tra tuần: `dayFreq`, `weekPlanLoad`, `neglected` (quen/it/lech), `suggestFor`; test `tests/test_vung_bo_quen.mjs`. Ngưỡng: quên = 0 set trực tiếp và < 3 set phụ; ít < 4 set/tuần (Pelland 2024, bản thảo); lệch theo tỉ lệ cặp.
- Ngưỡng là mặc định của app, chờ `kiem-chung-y-khoa`.

Hành vi kiểm thử được: `openspec/specs/can-vung-co/spec.md`.
