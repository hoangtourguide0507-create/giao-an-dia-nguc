---
type: Playbook
title: Phát hành lên GitHub Pages (triển khai trực tiếp)
description: Sau khi change gộp vào main cục bộ và kiểm sau gộp xanh - archive, đẩy main, kiểm Pages; quay lui bằng git revert.
tags: [playbook, deploy, release]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T08:00:00Z }
---

# Điều kiện

- Proposal của change đã được chủ repo duyệt trước khi build (cổng duy nhất) — [Quyết định 0007](/decisions/0007-bo-pa-trien-khai-truc-tiep.md).
- Mọi task đã gộp `--no-ff` vào `main` cục bộ; `.autobuild/status.json` `"status": "ok"` đúng SHA `main`.
- `openspec validate --all --strict` và `npm run check:okf` xanh.
- Nếu change đổi `index.html`: `CACHE` trong `sw.js` đã tăng (`gadn-vNN`).
- Nếu change đổi `push-server/`: Worker đã triển khai trước — [Máy chủ](/playbooks/trien-khai-may-chu.md).

# Các bước

1. `openspec archive <id>` (delta gộp vào `openspec/specs/`), cập nhật `knowledge/` và `knowledge/log.md`; commit trên nhánh, gộp vào `main`, kiểm lại xanh.
2. `git log origin/main..main --oneline` để thấy đúng những gì sắp lên.
3. `git push origin main` (hook `pre-push` chỉ cho `main`). Không chờ duyệt thêm.
4. GitHub Pages ("Deploy from a branch", `main` / `(root)`) tự dựng; kiểm `https://gym.fiddle.vn/sw.js` có `CACHE` mới.
5. Không ghi mốc `vN` (ADR 0001 đã lưu trữ); SHA phát hành là commit gộp trên `main`.

# Quay lui

Trên một nhánh: `git revert -m 1 <commit gộp>` → tăng `CACHE` nếu bản gỡ đổi `index.html` → gộp vào
`main` → kiểm sau gộp xanh → `git push origin main`. Không `push --force`, không xoá lịch sử.
