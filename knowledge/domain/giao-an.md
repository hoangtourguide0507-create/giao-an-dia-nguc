---
type: Domain Concept
title: Giáo án
description: Tập hợp ngày tập của một hồ sơ; mỗi ngày gồm các bài chính và bài thay thế.
tags: [domain, giao-an]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-giao-an
    resource: /openspec/specs/giao-an/spec.md
---

# Giáo án

Giáo án (`state.days`) là danh sách **ngày tập** (Day). Mỗi ngày có tên (Lưng, Ngực + Tay sau…) và danh sách [bài tập](/domain/bai-tap.md). Một hồ sơ có một giáo án riêng; "Sao chép giáo án" chỉ chép một lần, không liên kết.

- **Ngày tập** ≠ **buổi tập**: ngày là kế hoạch, buổi (Session) là lần tập thật — [Buổi tập](/domain/buoi-tap.md). Xoá ngày không xoá lịch sử buổi.
- **Ô bài** (slot): kiểu động tác; một ô có bài chính và bài thay thế, mỗi bài lịch sử riêng; xoay vòng sau 42 ngày.
- **Giáo án mẫu**: Phòng gym 4 ngày (`SAMPLE`) và Tại nhà 3 buổi (`HOME_PLAN`, `TPLS`).
- **Quyền sửa** theo [vai của máy](/domain/vai-may.md): máy HV chỉ sửa mức tạ đang tập; giáo án do HLV gửi và thay hẳn bản trên máy HV — [Hướng dữ liệu](/domain/huong-du-lieu.md).
- Mã nhận diện bài giữa các máy: `shKey(id) = '~' + 5 ký tự FNV-1a`, `canonKey = shKey(srcId || id)`, kèm `alias`.

## Gợi ý giáo án theo ngày

`planRules(day)` nhắc mềm trên máy HLV: ngày < 3 bài (`RULE_MIN`), > 8 bài (`RULE_MAX`), hoặc ≥ 4 bài cùng nhóm cơ chính (`RULE_SAME`); bài thay thế không tính. Ngưỡng là suy luận (độ tin cậy thấp–trung bình), xem [0009](/decisions/0009-goi-y-giao-an-theo-doi-chieu-y-khoa.md). Giáo án sắp gửi mà có bộ gợi ý chưa báo (`ruleSig` ∉ `settings.ruleSeen`) thì giữ bản gửi, báo HLV một lần (`ruleSheet`); báo rồi thì gửi bình thường. Giáo án đã gửi mà sai luật được nhắc một lần ở Việc cần làm của Phòng HLV.

Hành vi kiểm thử được: `openspec/specs/giao-an/spec.md`.
