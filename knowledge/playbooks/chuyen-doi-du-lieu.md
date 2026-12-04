---
type: Playbook
title: Thêm bước chuyển đổi dữ liệu cũ
description: Cách đổi định dạng dữ liệu mà máy người dùng (và máy chưa cập nhật) không mất dữ liệu.
tags: [playbook, migration, data]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
---

# Quy tắc

1. Ưu tiên **trường mới tuỳ chọn**: thiếu trường = giá trị mặc định; không tăng `v`. Máy chưa cập nhật phải bỏ qua trường lạ (kiểm `cleanEx` / `cleanPkg` giữ hoặc bỏ đúng trường).
2. Khi phải sửa dữ liệu có sẵn: thêm hàm `migNN(st)` cạnh `mig29`/`mig31`, chạy một lần theo cờ `settings.migNN`, gọi trong `loadState` **và** `normState` (để gói đồng bộ cũ không mang lại giá trị cũ).
3. Trường bỏ đi: thêm vào `purgeJunk` / `purgeStored`; không động tới buổi tập, giáo án, số đo, ảnh.
4. Trường đi qua máy chủ: thêm vào `SYNC_STRUCT` + `cleanEx` (bài) hoặc bộ làm sạch buổi; nếu máy chủ cần nhận loại bản ghi mới thì sửa `push-server/src/sync.js` và triển khai Worker trước.
5. Test: một test Node hoặc Playwright "mở dữ liệu bản cũ" (gieo trạng thái cũ, mở app, khẳng định dữ liệu còn và trường mới đúng), tên chứa mã scenario `du-lieu-cu.*` hoặc của capability.
6. Ghi phiên bản vào [Trạng thái hồ sơ](/data/state-ho-so.md) mục Versions.
