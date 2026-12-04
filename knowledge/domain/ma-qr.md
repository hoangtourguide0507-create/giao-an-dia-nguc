---
type: Domain Concept
title: Mã QR và thẻ
description: Mã HLV GAH1 (đăng ký máy HLV) và thẻ học viên GAV1 (nối máy học viên); mã kiểu cũ chỉ được nhận diện để từ chối.
tags: [domain, tai-khoan]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-tai-khoan
    resource: /openspec/specs/tai-khoan/spec.md
---

# Mã QR và thẻ

- `GAH1.<…>`: mã HLV chứa khoá HLV; máy chủ chỉ giữ băm (`HLV_HASH`). Ai có mã là HLV — giữ kín.
- `GAV1.<…>`: thẻ học viên chứa mã học viên + khoá học viên `k = base64url(HMAC-SHA256(hk, "gadn-hv:<mã>:<epoch>"))[0:32]`; máy chủ lưu `skh = SHA-256(k)`. Dùng lâu dài, tối đa 5 máy.
- Đọc: camera (`getUserMedia`, `jsQR` mỗi 90 ms, cắt giữa 85%), ảnh (`decodeQrImage`, trượt khung), dán chữ (`handleCodeText`) → `hubCode`.
- Vẽ: `qrcode(0, 'L')` → `qrDataUrl`; chia sẻ qua Web Share, dự phòng tải file / chép mã.
- Mã cũ `SOTA1/2`, `GAS1/2`, `GAQ1`, `GAP2`, `GAL1`, JSON `gadn-sync` → thông báo `OLD_CODE`.

Hành vi kiểm thử được: `openspec/specs/tai-khoan/spec.md`.
