---
type: Decision
title: 0008 Máy chưa có vai bám giáo án HLV, không tự soạn giáo án
description: Chỉ máy HLV soạn giáo án; máy HV và máy chưa vai chỉ nhận giáo án HLV gửi, sửa được mỗi mức tạ đang tập.
tags: [decision, vai-may, giao-an]
status: stable
generated: { by: claude-sonnet-5-5, at: 2026-12-04T12:00:00Z }
verified:
  - { by: human:owner, at: 2026-12-04T12:00:00Z }
---

# Context

Máy chưa có vai từng tự thêm ngày, bài và giáo án mẫu (BR-35.3 chỉ khoá máy HV). Chủ repo, 04/12/2026: máy chưa vai cũng như các máy khác, cần giáo án từ HLV và chỉ bám theo giáo án HLV đưa.

# Decision

1. `planLocked()` là `hubRole() !== 'hlv'`: chỉ máy HLV sửa giáo án.
2. Máy chưa vai chưa có ngày tập thấy "Chờ HLV gửi giáo án" kèm nút Quét QR (đường duy nhất để nhận giáo án); màn chào mừng không còn nút tạo giáo án.
3. Giáo án có sẵn trên máy chưa vai giữ nguyên, chỉ đọc; buổi tập, số đo, ảnh vẫn ghi được.
4. Không đổi định dạng dữ liệu hay `push-server/`.
