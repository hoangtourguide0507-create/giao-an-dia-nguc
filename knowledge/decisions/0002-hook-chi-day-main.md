---
type: Decision
title: 0002 Hook orchestra - chỉ main lên remote, tự kiểm sau khi gộp
description: Cài đủ hook orchestra; nhánh việc chỉ ở máy, chỉ main được đẩy; post-merge chạy bash tests/chay.sh; bỏ xem thử bằng raw.githack.
tags: [decision, git, hooks, workflow]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
---

# Context

Trước đây mỗi PA là nhánh `pa-<số>-<tên>` được đẩy lên GitHub để chủ repo xem thử qua
`https://raw.githack.com/<chủ>/<repo>/<nhánh>/index.html`; CLAUDE.md ghi "không dùng hook
post-merge" và nhắc agent tự chạy `bash tests/chay.sh` sau khi gộp. Chủ repo chọn "Cài đủ theo
orchestra" ngày 04/12/2026.

# Decision

- Hook trong `.git/hooks/` (không versioned): `pre-push` từ chối mọi ref trừ `refs/heads/main`;
  `post-merge` (và `post-rewrite`) chạy `~/.claude/skills/orchestra/scripts/autobuild.sh`, với
  `git config orchestra.autobuildcmd "bash tests/chay.sh"` nên bước kiểm là bộ nhẹ của dự án;
  kết quả ở `.autobuild/status.json` và `.autobuild/last.log` (git-ignore).
- Nhánh việc (task branch, worktree) chỉ nằm trên máy; gộp vào `main` bằng `git merge --no-ff`.
- Xem thử trước khi duyệt làm trên máy: `node scripts/serve.mjs` (hoặc máy chủ tĩnh bất kỳ) trên
  worktree của nhánh; không còn link raw.githack cho nhánh.

# Consequences

- Dòng CLAUDE.md về hook post-merge và link raw.githack đã gỡ.
- Agent dự án `trien-khai-pa` (bước `git push -u origin <nhánh>`, link githack) và `ux-ui`
  (đẩy nhánh) mâu thuẫn với quyết định này: bước đẩy nhánh sẽ bị hook chặn. Cần chủ repo quyết
  sửa hoặc bỏ hai agent này.
- Hook `pre-commit` chặn commit trên `main` mà CLAUDE.md cũ nhắc hiện **không có** trong
  `.git/hooks/` (kiểm 04/12/2026); quy tắc "không commit trực tiếp vào main" vẫn giữ bằng quy ước.
- Máy khác clone repo không có hook cho tới khi chạy `install.sh` của orchestra.
