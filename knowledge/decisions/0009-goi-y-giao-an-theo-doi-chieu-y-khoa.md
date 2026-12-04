---
type: Decision
title: 0009 Gợi ý giáo án theo đối chiếu y khoa, không theo luật cứng
description: Số bài mỗi ngày và số bài cùng nhóm cơ chính chỉ là nhắc mềm với ngưỡng 3 / 8 / 4; bản nháp "5–6 bài" và "không 2 bài cùng nhóm cơ" bị bỏ vì nguồn không ủng hộ.
tags: [decision, giao-an, y-khoa]
status: stable
generated: { by: claude-sonnet-5-5, at: 2026-12-04T17:00:00Z }
verified:
  - { by: human:owner, at: 2026-12-04T17:00:00Z }
---

# Context

Chủ repo đề xuất mỗi ngày 5–6 bài và không có hai bài cùng nhóm cơ chính, rồi yêu cầu ưu tiên kết quả đối chiếu y khoa (agent `kiem-chung-y-khoa`, tra mạng 04/12/2026). Chỉ một nguồn mở được toàn văn (Baz-Valle 2022, PMC8884877): 1 bài × 3 set × 2 ngày = 6 set/tuần, mức thấp. Không tìm thấy khuyến nghị ACSM/NSCA về số bài mỗi buổi, và không nguồn nào nói nên tránh hai bài cùng nhóm cơ.

# Decision

1. Nhắc mềm (không chặn lưu, không chặn gửi): ngày < 3 bài, > 8 bài, hoặc ≥ 4 bài cùng nhóm cơ chính. Bài thay thế không tính. Lời nhắc ghi "gợi ý của app, không phải khuyến nghị chính thức".
2. Bài thay thế gợi ý cùng nhóm cơ chính trước; khác nhóm vẫn lưu được kèm lời nhắc.
3. Giáo án sắp gửi mà có bộ gợi ý chưa báo thì giữ bản gửi và báo HLV một lần; báo rồi thì gửi bình thường kể cả còn sai luật.
4. Ngưỡng là hằng số (`RULE_MIN`, `RULE_MAX`, `RULE_SAME`) để chủ repo đổi khi có nguồn tốt hơn. Nhắc tổng set tuần (nguồn nêu ~10 set/tuần, app đang coi < 4 là "ít") để dành cho change riêng.
