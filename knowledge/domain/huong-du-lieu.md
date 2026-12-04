---
type: Domain Concept
title: Hướng dữ liệu
description: Giáo án chỉ đi HLV → học viên; lịch sử tập và dữ liệu cơ thể chỉ đi học viên → HLV.
tags: [domain, sync]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-sync
    resource: /openspec/specs/sync/spec.md
---

# Hướng dữ liệu

| dữ liệu | chiều | ai sửa |
|---|---|---|
| Giáo án (`plan@hlv`) | HLV → HV | HLV; HV chỉ sửa mức tạ đang tập |
| Lịch sử tập (`buoi:`) | HV → HLV | HV; HLV chỉ đọc |
| Số đo, ảnh body, chiều cao, giới tính | HV → HLV | HV; HLV chỉ xem |
| Báo cơ chưa phục hồi (`dau@hv`) | HV → HLV | HV |
| Lời nhắc xin giáo án (`xin@hv`) | HV → HLV | HV |
| Máy tập và máy chọn cho bài (`may@hv`, `may-chon@hv`) | HV → HLV | HV |
| Hồ sơ HLV (`sl:tu-tap`) | giữa các máy HLV | HLV |

Tham chiếu chéo: HLV dựa vào lịch sử để soạn giáo án (Tạo giáo án từ lịch sử, lịch sử trong màn sửa bài); HV tập theo giáo án. Mỗi học viên một giáo án riêng ([PA-46](/product/lich-su-pa.md), BR-35).

Hành vi kiểm thử được: `openspec/specs/sync/spec.md`.
