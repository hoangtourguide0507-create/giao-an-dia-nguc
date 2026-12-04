---
type: Playbook
title: Quy trình một thay đổi (OpenSpec change)
description: Từ yêu cầu của chủ repo tới main - proposal, design, tasks, cổng duyệt, nhánh việc cục bộ, gộp, phát hành.
tags: [playbook, workflow, openspec]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
---

# Các bước

1. **Proposal** (thay "BR" của epic): `openspec/changes/<id>/proposal.md` — Why, What changes, Wireframes (nếu có UI), Impact (capability, dữ liệu, offline, vai, ngoài phạm vi). Mã change `pa-<số>-<động-từ>-<tên>`, số PA tiếp từ 63; mã BR mới từ BR-51. → **Cổng BR**: chủ repo duyệt.
2. **Design** (thay "SA" của epic): `design.md` (+ `ui.md`), delta spec `specs/<capability>/spec.md` (ADDED / MODIFIED / REMOVED). Con số chuyên môn qua `kiem-chung-y-khoa`. → **Cổng EA**.
3. **Tasks**: `tasks.md` (Scenarios, Files, Test, Done when; có bước tăng `CACHE`). `openspec validate <id> --strict`. → **Cổng plan**; commit tài liệu lên `main`.
4. **Build**: mỗi task một nhánh/worktree **cục bộ** rẽ từ `main`; TDD — test đỏ trước (tên chứa mã scenario), rồi code; `bash tests/chay.sh` xanh; Playwright file liên quan nếu đụng giao diện (không chạy trên cloud). Review/QA xong thì gộp vào `main` **cục bộ** bằng `git merge --no-ff` (không chờ duyệt); hook post-merge tự chạy `bash tests/chay.sh`; chưa đẩy lên GitHub.
5. **Xem thử** trên máy: `node scripts/serve.mjs` trên worktree (không còn link raw.githack).
6. **Archive**: `openspec archive <id>`, cập nhật `knowledge/` + `log.md`.
7. **Cổng deploy** ("Duyệt PA-x", chỉ chặn việc đẩy `main`) → [Phát hành](/playbooks/phat-hanh.md) → mốc vN — [Quyết định 0006](/decisions/0006-gop-cuc-bo-duyet-de-day.md).

Sửa lỗi nhỏ: change `fix-<tên>` chỉ có tasks (spec khi thiếu scenario), vẫn qua cổng deploy.
