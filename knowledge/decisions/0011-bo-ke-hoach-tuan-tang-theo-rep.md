---
type: Decision
title: 0011 Bỏ Kế hoạch tuần, lên tạ theo rep thay vì theo tuần
description: Gỡ Kế hoạch tuần, lộ trình 8 tuần và cổng 6 ngày; tăng theo rep (8–12, 2 buổi liền đạt rep tối đa) là cách gợi ý lên tạ duy nhất.
tags: [decision, goi-y-ta]
status: stable
generated: { by: claude-opus-5-5, at: 2026-12-05T08:30:00Z }
verified:
  - { by: human:owner, at: 2026-12-05T08:18:00Z }
---

# Context

App gợi ý lên tạ theo lịch tuần: bảng Kế hoạch tuần tự mở mỗi thứ Hai để duyệt mức tạ, cổng 6 ngày coi mỗi tuần là một lần tăng, lời gợi ý ghi "Tuần này lên … / Tuần sau lên …", lộ trình 8 tuần giả định tuần nào cũng lên tạ. Chủ repo đánh giá tăng tạ mỗi tuần là phi lý (05/12/2026) và chọn "Gỡ cả 3, đổi cách tăng".

# Decision

1. Gỡ capability `ke-hoach-tuan` (bảng, banner, chế độ Ưu tiên nhóm cơ, việc duyệt ở Phòng HLV) và lộ trình 8 tuần.
2. Gợi ý lên tạ chỉ theo tăng theo rep (double progression): giữ mức, thêm rep tới rep tối đa (mặc định 12); mọi set đạt rep tối đa 2 buổi liền thì lên 1 mức tăng theo chuẩn; set Hỏng thì giữ thêm 1 buổi. Không cổng theo ngày/tuần.
3. Deload vẫn theo chu kỳ 6 + 1 tuần tự động.
4. `mig32` đặt `progMode: 'double'` và xoá `weekPlans`, `wpSkip` một lần.

# Consequences

- Bài đang đạt 3×10 không còn được gợi ý lên ngay; phải lên 12 rep trước. Người dùng vẫn tự đặt "Mức tạ đang tập" được.
- Luật và con số giữ từ BR-05.3 đã có trong app (khoảng 8–12, 2 buổi); không thêm con số chuyên môn mới.
- Test Playwright liên quan cần sửa trên local (không chạy trên cloud) — ghi ở [Tồn đọng](/product/ton-dong.md).
