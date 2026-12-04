---
type: Domain Concept
title: Hồ sơ người tập
description: Một người tập trên máy với dữ liệu riêng; máy có tối đa 8 hồ sơ, cài đặt dùng chung.
tags: [domain, nguoi-tap]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-nguoi-tap
    resource: /openspec/specs/nguoi-tap/spec.md
---

# Hồ sơ người tập

- `profiles = { active, list: [{ id, name, color, goal? }] }` — [IndexedDB](/data/indexeddb.md). Hồ sơ đầu là `p1` (khoá `state`), hồ sơ khác `state:<pid>`.
- Hồ sơ mặc định tên "Tôi". Máy chưa có vai chỉ có một hồ sơ (dữ liệu cũ nhiều hồ sơ vẫn giữ).
- Trên máy HLV: một [hồ sơ HLV](/domain/ho-so-hlv.md) (`sl:tu-tap`) + hồ sơ học viên (gắn thẻ qua `settings.sync.map[mã HV] = pid`).
- `switchProfile` lưu hồ sơ hiện tại, nạp hồ sơ mới; đổi id bằng `renameProfile` (từ chối khi đang tập dở).
- Cài đặt dùng chung (`GLOBAL_KEYS`) chép sang hồ sơ khi chuyển người.

Hành vi kiểm thử được: `openspec/specs/nguoi-tap/spec.md`.
