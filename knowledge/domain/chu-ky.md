---
type: Domain Concept
title: Chu kỳ & deload
description: Chu kỳ 6 tuần tập + 1 tuần deload tính từ cycleStart; tự sang chu kỳ mới sau tuần deload.
tags: [domain, goi-y-ta]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-goi-y-ta
    resource: /openspec/specs/goi-y-ta/spec.md
---

# Chu kỳ & deload

- `settings.cycleStart` đặt ở buổi đầu tiên; `deloadEvery: 6`. Tuần 1–6 là "Tuần x/6", tuần 7 là "Tuần deload".
- Tuần deload: gợi ý ~90% W, giữ số set, không thêm drop set, buổi không cập nhật mức đang tập.
- Hết tuần deload mà chưa bấm "Xong deload" thì `cycleInfo` dời `cycleStart` sang thứ Hai sau tuần deload ([PA-28](/product/lich-su-pa.md)).
- Deload chỉ theo chu kỳ; Kế hoạch tuần (chọn Deload bất kỳ tuần nào) đã bỏ ([0011](/decisions/0011-bo-ke-hoach-tuan-tang-theo-rep.md)).

Hành vi kiểm thử được: `openspec/specs/goi-y-ta/spec.md`.
