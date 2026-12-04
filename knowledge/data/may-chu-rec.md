---
type: Data Store
title: Máy chủ đồng bộ (SQLite của Durable Object)
description: Bảng tv, tb, rec, meta, img, chal, pk trong push-server/src/sync.js và các loại bản ghi plan@hlv, buoi, do@hv, anh@hv, ho-so@hv, dau@hv, xin@hv, ten@hlv.
tags: [data, server, sync, cloudflare]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
---

# Schema

Nguồn: `push-server/src/sync.js` (`CREATE TABLE`), gắn vào `Hub.fetch` qua tiền tố `/s/`.

| bảng | cột | ghi chú |
|---|---|---|
| `tv` | `id, ten, kieu ('hv'\|'sl'), skh, khoa, cuoi` | thẻ học viên; `sl` = hồ sơ HLV (`sl:tu-tap`); `skh` = băm khoá học viên |
| `tb` | `hv, dkh, ten, cuoi` | máy đã nối của học viên (≤ 5); `dkh` = băm khoá máy |
| `rec` | `hv, k, id, seq, t, vai, xoa, d` | bản ghi đồng bộ; khoá `(hv, k, id)`; `seq` tăng toàn phòng; bản `t` cũ hơn bị từ chối |
| `meta` | `k, v` | bộ đếm |
| `img` | `hv, h, n, d, at` | ảnh base64 ≤ 1,2 MB; hạn mức 400 MB/học viên, 4 GB/phòng |
| `chal`, `pk` | | passkey [PA-33b](/product/lich-su-pa.md) — app đã bỏ dùng (BR-27.5), máy chủ vẫn còn |

Loại bản ghi `k`: `buoi:<id>` (buổi tập, ≤ 256 KB), `plan@hlv` (giáo án HLV → HV, ≤ 1 MB),
`plan@hv` (máy chủ còn nhận nhưng app không tạo, BR-35.5), `do@hv` (số đo), `anh@hv` (ảnh body),
`ho-so@hv` (chiều cao, giới tính), `dau@hv` (báo cơ chưa phục hồi, bỏ bản > 24 giờ), `may@hv` (máy tập, mỗi máy một bản ghi) và `may-chon@hv` (máy chọn cho từng bài, id cố định `may-chon`), `xin@hv` (học viên nhắc HLV gửi giáo án, id cố định `xin`, báo HLV tối đa một lần mỗi 12 giờ), `ten@hlv`
(tên hồ sơ HLV, chỉ trong `sl:`). HV ghi bản `@hv`; HLV ghi `@hlv` và `buoi` của `sl:`; sai vai → 403.

Xác thực: `Bearer h.<khoá HLV>` (băm khớp secret `HLV_HASH`) hoặc `Bearer v.<mã HV>.<khoá máy>`.
Quản trị chỉ đọc: `Bearer a.<ADMIN_KEY>` cho `GET /s/admin/giao-an`.

# Indexes

Khoá chính như trên; kéo theo `seq` (`GET /s/doi?since=<seq>`, phân trang `con`).

# Versions

- [PA-33](/product/lich-su-pa.md): `tv`, `tb`, `rec`, `meta`; [PA-33b](/product/lich-su-pa.md): `img`, `chal`, `pk`; [PA-40](/product/lich-su-pa.md): `dau@hv`; [PA-44](/product/lich-su-pa.md):
  `ten@hlv`; [PA-46](/product/lich-su-pa.md): admin; [PA-48](/product/lich-su-pa.md): `do@hv`, `anh@hv`, `ho-so@hv`.
- Đổi máy chủ phải triển khai Worker trước khi phát hành app cần nó; app cũ gặp 400/403 chỉ bỏ
  qua bước tương ứng — [Playbook máy chủ](/playbooks/trien-khai-may-chu.md).

# Examples

`rec { hv: "a1b2", k: "buoi:s9", id: "s9", seq: 1042, t: 1764830000000, vai: "hv", xoa: 0, d: "{…buổi JSON…}" }`
