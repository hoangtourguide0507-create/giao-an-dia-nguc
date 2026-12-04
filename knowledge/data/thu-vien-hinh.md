---
type: Data Store
title: Thư viện hình minh hoạ (Free Exercise DB, gói GAP1)
description: Hình minh hoạ 2 tư thế cho ~873 bài, tải lẻ từ GitHub hoặc theo 2 gói exdb-1.bin, exdb-2.bin, lưu ở store photos.
tags: [data, images, offline]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
---

# Schema

- Nguồn: Free Exercise DB (`yuhonas/free-exercise-db`), danh mục `EXDB` nhúng trong `index.html`;
  `exdbMatch` dịch từ khoá Việt → Anh (`VI_EN`) và tự gán khi điểm ≥ 0,75.
- Hình lẻ: `https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/<gid>/<0|1>.jpg`
  → nén → `photos` khoá `exdb:<gid>:<0|1>`.
- Gói offline `exdb-1.bin`, `exdb-2.bin` (~20 MB): `"GAP1"` + `uint32 LE` độ dài chỉ mục + chỉ
  mục JSON `[[key, offset, length]]` + dữ liệu WebP; tải cùng nguồn (dự phòng địa chỉ github.io),
  đọc luồng để báo tiến độ, gọi `navigator.storage.persist()`; `kv` `exdbPack = { n, at }`.
- Service worker không cache `.bin` (đã nằm trong IndexedDB).

# Indexes

Theo khoá `exdb:<gid>:<i>`.

# Versions

- [PA-28](/product/lich-su-pa.md): "Xoá toàn bộ dữ liệu" giữ `exdb:*`. [PA-40](/product/lich-su-pa.md): máy HV chỉ thấy trạng thái, không tải/xoá.

# Examples

`photos["exdb:Barbell_Squat:0"] = "data:image/webp;base64,…"`
