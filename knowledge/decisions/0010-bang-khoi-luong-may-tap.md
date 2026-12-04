---
type: Decision
title: 0010 Bảng khối lượng theo máy tập của học viên
description: Học viên khai báo máy thật và bảng khối lượng; gợi ý tạ, khởi động và +/− bám bảng cố định, số gõ tay luôn được giữ; tạ đơn bài mới nấc 2,5 kg.
tags: [decision, goi-y-ta, dong-bo]
status: stable
generated: { by: claude-sonnet-5-5, at: 2026-12-04T17:00:00Z }
verified:
  - { by: human:owner, at: 2026-12-04T17:00:00Z }
---

# Context

App chỉ có một nấc chung cho cả bài nên hay gợi số không có thật ở phòng tập. Chủ repo chốt: tạ tay mặc định 2,5 · 5 · 7,5 … kg; HLV chọn loại phương pháp cho bài, học viên chọn máy thật kèm bảng khối lượng; dữ liệu lưu ở IndexedDB (không localStorage) và đồng bộ lên máy chủ.

# Decision

1. Bài có `method` (`may` kèm `mname`, `ta-tay`, `khac`); thiếu = bài cũ, hành vi không đổi.
2. Máy học viên `{ id, name, kind, mode: 'bang'|'tu-do', rungs? }` và `machinePick[exId]` nằm trong state hồ sơ; giáo án HLV gửi về không ghi đè.
3. Bảng cố định: tăng đúng một mức (không áp trần 10%), khởi động và drop set làm tròn về mức, hoà thì mức thấp; số học viên gõ tay giữ nguyên.
4. Đồng bộ HV → máy chủ → HLV (chỉ đọc) bằng `may@hv` và `may-chon@hv`; triển khai Worker trước khi đẩy `main`.
5. Nấc 2,5 / 4,5 / 5 kg là thực hành, chưa có khảo sát chính thức: bảng luôn sửa được, không ép làm tròn khi gõ tay.
