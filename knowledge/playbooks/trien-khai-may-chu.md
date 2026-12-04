---
type: Playbook
title: Sửa và triển khai máy chủ push-server
description: Kiểm và triển khai Cloudflare Worker push-server/ trước khi phát hành app cần nó.
tags: [playbook, server, cloudflare]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
---

# Các bước

1. Sửa `push-server/src/*.js`; giữ tương thích app cũ (bản ghi lạ → 400/403 có chủ đích, app cũ bỏ qua).
2. Kiểm: `node tests/test_push_server.mjs`, `node tests/test_hub_sync.mjs`, `node tests/test_hub_anh_passkey.mjs`, `node tests/test_dedupe_plan.mjs` (đều trong `bash tests/chay.sh`, chạy `push-server/src/index.js` với `node:sqlite` thật).
3. Đóng gói thử: `cd push-server && npx wrangler deploy --dry-run --outdir <thư mục tạm>`.
4. Triển khai (chủ repo/HLV làm, cần tài khoản Cloudflare): `npx wrangler deploy` hoặc nút Deploy to Cloudflare theo `push-server/HUONG-DAN.md`. Secret: `HLV_HASH`, tuỳ chọn `ADMIN_HASH`, `RP_ID`, `RP_ORIGIN`, `IMG_QUOTA_*`.
5. Chỉ sau đó mới phát hành app — [Phát hành](/playbooks/phat-hanh.md).

Agent dự án `may-chu` chuyên phần này.
