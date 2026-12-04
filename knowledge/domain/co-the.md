---
type: Domain Concept
title: Cơ thể và số đo
description: Số đo theo ngày (cân, mỡ, cơ, eo, mỡ nội tạng, nhịp tim nghỉ, HRV), ảnh trước/sau, chiều cao, giới tính.
tags: [domain, co-the]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-co-the
    resource: /openspec/specs/co-the/spec.md
---

# Cơ thể và số đo

- `state.body`: mỗi ngày tối đa 1 lần đo; `u` = thời điểm sửa (bản mới hơn thắng khi đồng bộ).
- `state.bodyPhotos`: ảnh ở store `photos`; 3 tư thế Trước / Nghiêng / Sau.
- Chuẩn so sánh: mỡ nam 10–20 / nữ 18–28 %, eo nam < 90 / nữ < 80 cm (châu Á), mỡ nội tạng < 10, BMI ngưỡng châu Á.
- Đánh giá thành phần: `fatKg = weight × bodyFat / 100`, `leanKg = weight − fatKg`; mốc so sánh `refOf` = lần đo cuối tháng trước; ngưỡng 0,3 kg.
- Cân nặng gần ngày tập nhất (`bodyKgAt`) dùng cho kcal buổi tập.
- Hướng dữ liệu HV → máy chủ → HLV; HLV chỉ xem — [Hướng dữ liệu](/domain/huong-du-lieu.md).

Hành vi kiểm thử được: `openspec/specs/co-the/spec.md`.
