---
type: Domain Concept
title: Hồ sơ HLV
description: Hồ sơ tự tập của HLV, id cố định sl:tu-tap trên máy và trên máy chủ, đồng bộ giữa các máy HLV.
tags: [domain, ho-so-hlv]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-ho-so-hlv
    resource: /openspec/specs/ho-so-hlv/spec.md
---

# Hồ sơ HLV

- `HLV_SELF = 'sl:tu-tap'`; `hlvSelf()` kiểm hồ sơ id này có trong `profiles.list`.
- Trên máy chủ: `tv.id = 'tu-tap'`, `kieu = 'sl'`, tạo một lần (`hubSelfMake`, cờ `settings.sync.selfMade`); không có thẻ, không báo đẩy, chỉ HLV đọc/ghi.
- Kéo: `hubPullSelf` (`GET /s/doi?hv=sl:tu-tap&since=selfSeq`); tên qua `ten@hlv`.
- Đổi hồ sơ HLV: `hubSelfPick` (nhường id, hồ sơ cũ có dữ liệu thành học viên có thẻ mới, cũ trống thì xoá); cần quét đúng mã HLV nếu có dữ liệu.
- Bảo vệ máy trống: `planH[mã]` đặt trước khi đồng bộ để không gửi giáo án trống đè máy chủ (BR-28.7).

Hành vi kiểm thử được: `openspec/specs/ho-so-hlv/spec.md`.
