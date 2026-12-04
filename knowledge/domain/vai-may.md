---
type: Domain Concept
title: Vai của máy
description: Mỗi máy có đúng một vai - HLV (mã GAH1), HV (thẻ GAV1) hoặc chưa có vai - quyết định tính năng và quyền sửa.
tags: [domain, nguoi-tap]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-nguoi-tap
    resource: /openspec/specs/nguoi-tap/spec.md
---

# Vai của máy

`hubRole()`: `hlv` khi có `settings.sync.hk`; `hv` khi có `settings.sync.dk`, `i`, `ten`; rỗng = chưa có vai.

| | chưa có vai | HV | HLV |
|---|---|---|---|
| Số hồ sơ | 1 | 1 | ≤ 8 |
| Sửa giáo án | không (`planLocked`), chỉ mức tạ; chờ HLV gửi | không (`planLocked`), chỉ mức tạ | có, cho mọi hồ sơ |
| Phòng HLV, Bảng HLV, thẻ QR | không | không | có |
| Ghi buổi tập | có | có | chỉ hồ sơ HLV (`histLocked` khi xem học viên) |
| Sửa số đo/ảnh | có | có | chỉ hồ sơ HLV (`bodyLocked`) |
| Thư viện hình | tải/xoá | chỉ trạng thái | tải/xoá |

`planLocked()` = `hubRole() !== 'hlv'`: chỉ máy HLV soạn giáo án ([0008](/decisions/0008-may-chua-vai-bam-giao-an-hlv.md)); máy chưa vai cũ có giáo án giữ ở chế độ chỉ đọc.

Vai lấy từ [mã QR](/domain/ma-qr.md); chế độ HLV kiểu công tắc cũ đã bỏ ([PA-38](/product/lich-su-pa.md)).

Hành vi kiểm thử được: `openspec/specs/nguoi-tap/spec.md`.
