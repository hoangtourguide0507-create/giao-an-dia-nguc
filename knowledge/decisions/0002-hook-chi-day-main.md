---
type: Decision
title: 0002 Hook orchestra - chỉ main lên remote, tự kiểm sau khi gộp
description: Cài đủ hook orchestra; nhánh việc chỉ ở máy, chỉ main được đẩy; post-merge chạy bash tests/chay.sh; bỏ xem thử bằng raw.githack.
tags: [decision, git, hooks, workflow]
status: stable
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
verified:
  - { by: human:owner, at: 2026-12-04T06:00:00Z }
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
- Nhánh việc (task branch, worktree) chỉ nằm trên máy; gộp vào `main` bằng `git merge --no-ff`; `main` xanh thì đẩy ngay ([Quyết định 0007](/decisions/0007-bo-pa-trien-khai-truc-tiep.md)).
- Xem thử trước khi duyệt làm trên máy: `node scripts/serve.mjs` (hoặc máy chủ tĩnh bất kỳ) trên
  worktree của nhánh; không còn link raw.githack cho nhánh.

# Consequences

- Dòng CLAUDE.md về hook post-merge và link raw.githack đã gỡ.
- Agent dự án `trien-khai-pa` và `duyet-pa` (đẩy nhánh `pa-*`, link raw.githack) đã xoá theo lệnh
  chủ repo 04/12/2026; `ux-ui`, `kiem-thu`, `may-chu` đã bỏ bước đẩy nhánh / link githack.
- Hook `pre-commit` chặn commit trên `main` (trừ lúc đang gộp) không có trong `.git/hooks/` lúc
  kiểm 04/12/2026; orchestrator cài lại — [Quyết định 0006](/decisions/0006-gop-cuc-bo-duyet-de-day.md).
- Máy khác clone repo không có hook cho tới khi chạy `install.sh` của orchestra.
