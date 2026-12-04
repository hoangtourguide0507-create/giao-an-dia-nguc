---
type: Domain Concept
title: Kiểu tải của bài
description: Cách đọc số kg của bài - tạ thường, tạ ôm/đeo thêm, không tạ thuần, máy trợ lực, bài tính giây.
tags: [domain, bai-khong-ta]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-bai-khong-ta
    resource: /openspec/specs/bai-khong-ta/spec.md
---

# Kiểu tải của bài

`loadMode(ex)` trả một trong:

| kiểu | số kg nghĩa là | tăng tiến |
|---|---|---|
| `kg` | tạ thường | [Gợi ý mức tạ](/domain/goi-y-ta.md) |
| `load` | tạ ôm/đeo thêm (0 = chỉ cơ thể) | 0 kg: thêm rep → nấc → "ôm/đeo thêm 2,5 kg"; > 0 kg: như bài tạ |
| `bw` | không tạ thuần | rep / nấc bài (`BW`, `bwVerdict`) |
| `assist` | kg trợ lực (càng ít càng nặng) | giảm trợ lực `assistVerdict` |
| `time` | ô rep là giây | +5 giây, trần 60 |

- Nấc bài (dễ → khó) cho 10 họ trong `BW`; mỗi nấc có hình, cách đặt người, lời nhắc `BW_CUES`.
- Hiển thị: 0 kg ghi "Không tạ" (không dùng chữ "tự trọng"); tên cũ `BW_OLD` tự đổi.
- Tấn tạ: chỉ phần tạ thêm; trợ lực không tính (`mul = 0`), không báo kỷ lục.

Hành vi kiểm thử được: `openspec/specs/bai-khong-ta/spec.md`.
