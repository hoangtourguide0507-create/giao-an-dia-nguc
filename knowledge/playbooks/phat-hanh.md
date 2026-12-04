---
type: Playbook
title: Phát hành lên GitHub Pages
description: Sau lệnh "Duyệt PA-x" - kiểm main cục bộ đã gộp, đẩy main, chờ Pages dựng, ghi mốc vN.
tags: [playbook, deploy, release]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
---

# Điều kiện

- Mọi task của change đã gộp vào `main` **cục bộ** (lúc build, không cần chờ duyệt) và hook post-merge xanh — [Quyết định 0006](/decisions/0006-gop-cuc-bo-duyet-de-day.md).
- Chủ repo đã nhắn "Duyệt PA-x" (cổng deploy: chỉ chặn việc đẩy `main`); `openspec validate <id> --strict` xanh.
- `main` cục bộ không chứa change nào khác chưa duyệt (nếu có: `git revert -m 1 <merge>` trước khi đẩy).
- Nếu change đổi `index.html`: `CACHE` trong `sw.js` đã tăng (`gadn-vNN`).
- Nếu change đổi `push-server/`: Worker đã triển khai trước — [Máy chủ](/playbooks/trien-khai-may-chu.md).

# Các bước

1. Trên `main` (checkout chính): `git log origin/main..main --oneline` để thấy đúng những gì sắp lên.
2. Đọc `.autobuild/status.json` (`"status": "ok"`, đúng SHA `main`); đỏ thì dừng, không đẩy; sửa bằng commit trên nhánh rồi gộp lại.
3. `git push origin main` (hook `pre-push` chỉ cho `main`).
4. GitHub Pages ("Deploy from a branch", `main` / `(root)`) tự dựng; kiểm `https://gym.fiddle.vn/sw.js` có `CACHE` mới.
5. Thêm dòng mốc `vN | SHA | ngày | Duyệt PA-x (<change-id>): …` vào `docs/adr/0001-bo-nhanh-moc.md` — [Quyết định 0005](/decisions/0005-moc-duyet-giu-adr-0001.md) — commit trên nhánh tài liệu rồi gộp và đẩy.
6. Archive change: `openspec archive <id>`; ghi `knowledge/log.md`.

# Duyệt lại vX

Tra SHA của `vX` trong ADR 0001 → `git checkout main && git rm -rq . && git checkout <SHA> -- .` trên nhánh → tăng `CACHE` cao hơn bản đang chạy → commit "Quay lại vX" → gộp, đẩy → dòng mốc mới. Không `push --force`.
