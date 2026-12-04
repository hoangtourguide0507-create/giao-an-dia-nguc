---
type: Decision
title: 0005 Giữ bảng mốc duyệt vN trong ADR 0001
description: Mỗi lần chủ repo duyệt và main được phát hành, thêm một dòng vN | SHA | ngày | nội dung vào docs/adr/0001-bo-nhanh-moc.md; "Duyệt lại vX" giữ như cũ.
tags: [decision, release, milestone]
status: deprecated
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
verified:
  - { by: human:owner, at: 2026-12-04T06:00:00Z }
---

> **Đã thay bằng [Quyết định 0007](/decisions/0007-bo-pa-trien-khai-truc-tiep.md) (04/12/2026).** Giữ lại làm lịch sử.

# Context

[ADR 0001](../../docs/adr/0001-bo-nhanh-moc.md) (22/10/2026) thay nhánh mốc `moc/v<số>` bằng bảng
SHA trên `main`; mốc cuối là v47 = `41d2051` (PA-62). Chủ repo muốn giữ cách này.

# Decision

- ADR 0001 tiếp tục được dùng và **không** chuyển vào `knowledge/` (vẫn được cập nhật, không
  lưu trữ). Mỗi lần duyệt một change PA và gộp vào `main`, thêm dòng `vN | SHA main | ngày |
  Duyệt PA-x (<change-id>): …`.
- "Duyệt lại vX": tra SHA, đưa cây file `main` về cây của SHA đó bằng một commit mới (không
  `push --force`), tăng `CACHE` trong `sw.js`, thêm dòng mốc mới.
- Ai ghi mốc: bước phát hành (orch-devops) sau khi `main` xanh.

# Consequences

- Có hai nơi quyết định: ADR 0001 (mốc) và `knowledge/decisions/` (kiến trúc, quy trình). Quyết
  định mới viết ở `knowledge/decisions/`.
