---
type: Data Store
title: IndexedDB so-ta và localStorage
description: Kho dữ liệu trên máy - IndexedDB so-ta v1 với store kv (hồ sơ, trạng thái) và photos (ảnh, hình, video); localStorage chỉ giữ giao diện.
tags: [data, indexeddb, ldb]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
---

# Schema

Truy cập qua lớp `LDB` trong `index.html` (IndexedDB + bộ nhớ dự phòng khi IndexedDB không mở được).

| store | khoá | giá trị |
|---|---|---|
| `kv` | `profiles` | `{ active, list: [{ id, name, color, goal? }] }`; id `sl:tu-tap` = hồ sơ HLV |
| `kv` | `state` (hồ sơ `p1`), `state:<pid>` | trạng thái một hồ sơ — [Trạng thái hồ sơ](/data/state-ho-so.md) |
| `kv` | `exdbPack` | `{ n, at }` đã tải thư viện hình |
| `kv` | `pushRegH` | băm lần đăng ký thông báo gần nhất |
| `photos` | `<uid>` | ảnh máy tập / ảnh body, data URL JPEG nén |
| `photos` | `exdb:<gid>:<0\|1>` | hình minh hoạ (JPEG từ GitHub hoặc WebP từ gói offline) |
| `photos` | `vid:<uid>` | video của tôi (Blob, ≤ 120 MB) |
| localStorage | `gadn-skin` | `amber` / `gold`, để tô màu trước khi IndexedDB mở |

Khoá cũ được dọn khi khởi động: `drvUp:*`, `syncUndo`, `undo`, `prevDays`.

# Indexes

Không có index phụ: mọi truy cập theo khoá.

# Versions

- IndexedDB `so-ta` v1 từ đầu; phiên bản lược đồ nằm trong trạng thái (`v: 3`), không ở IndexedDB.
- "Xoá toàn bộ dữ liệu" xoá mọi khoá trừ `exdb:*` ([PA-28](/product/lich-su-pa.md)).

# Examples

`kv` `profiles` → `{ "active": "sl:tu-tap", "list": [{ "id": "sl:tu-tap", "name": "Tôi", "color": 0 }, { "id": "p2", "name": "An", "color": 1 }] }`
