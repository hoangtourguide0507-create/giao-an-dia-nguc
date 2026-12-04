---
type: Playbook
title: Phát hành lên GitHub Pages
description: Gộp change đã duyệt vào main, để hook kiểm, đẩy main, chờ Pages dựng, ghi mốc vN.
tags: [playbook, deploy, release]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
---

# Điều kiện

- Change đã qua cổng của chủ repo ("Duyệt PA-x" hoặc lệnh tương đương); `openspec validate <id> --strict` xanh.
- Nếu change đổi `index.html`: `CACHE` trong `sw.js` đã tăng (`gadn-vNN`).
- Nếu change đổi `push-server/`: Worker đã triển khai trước — [Máy chủ](/playbooks/trien-khai-may-chu.md).

# Các bước

1. Trên `main` (checkout chính): `git merge --no-ff <nhánh>`.
2. Hook `post-merge` chạy `bash tests/chay.sh`; đọc `.autobuild/status.json` (`"status": "ok"`). Đỏ thì dừng, không đẩy; sửa bằng commit trên nhánh rồi gộp lại.
3. `git push origin main` (hook `pre-push` chỉ cho `main`).
4. GitHub Pages ("Deploy from a branch", `main` / `(root)`) tự dựng; kiểm `https://gym.fiddle.vn/sw.js` có `CACHE` mới.
5. Thêm dòng mốc `vN | SHA | ngày | Duyệt PA-x (<change-id>): …` vào `docs/adr/0001-bo-nhanh-moc.md` — [Quyết định 0005](/decisions/0005-moc-duyet-giu-adr-0001.md) — commit trên nhánh tài liệu rồi gộp và đẩy.
6. Archive change: `openspec archive <id>`; ghi `knowledge/log.md`.

# Duyệt lại vX

Tra SHA của `vX` trong ADR 0001 → `git checkout main && git rm -rq . && git checkout <SHA> -- .` trên nhánh → tăng `CACHE` cao hơn bản đang chạy → commit "Quay lại vX" → gộp, đẩy → dòng mốc mới. Không `push --force`.
