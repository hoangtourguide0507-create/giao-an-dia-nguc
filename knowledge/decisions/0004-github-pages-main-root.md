---
type: Decision
title: 0004 GitHub Pages dựng từ main /(root)
description: Pages tiếp tục phục vụ thẳng thư mục gốc của main (không build vào docs/); docs/ là tài liệu; thêm .nojekyll và robots.txt.
tags: [decision, deploy, github-pages]
status: stable
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
verified:
  - { by: human:owner, at: 2026-12-04T06:00:00Z }
---

# Context

Mặc định orchestra build vào `docs/` và cho Pages phục vụ `main` `/docs`. Repo này không có bước
build: app chạy thẳng từ `index.html` ở gốc, còn `docs/` chứa tài liệu (BR, SA, epic, ADR).
Pages đang dựng từ `main` / `(root)` ("Deploy from a branch"), tên miền `gym.fiddle.vn` (`CNAME`).

# Decision

- Giữ Pages: `main` / `(root)`. Không dùng script deploy của orchestra (build vào `docs/` sẽ đè tài liệu).
- Thêm `.nojekyll` (rỗng) để Pages không chạy Jekyll, và `robots.txt` cho phép mọi crawler.
- Không thêm hai file này vào `SHELL` của `sw.js`, nên không tăng `CACHE`.
- Phát hành = gộp vào `main` rồi `git push origin main`; Pages tự dựng — [Playbook phát hành](/playbooks/phat-hanh.md).

# Consequences

- Mọi file ở gốc `main` đều công khai trên site (kể cả `knowledge/`, `openspec/`, `tests/`) —
  như trước đây với `docs/`. Không để bí mật trong repo.
- `.nojekyll` làm Pages không còn bỏ qua thư mục bắt đầu bằng `_` hay `.`; hiện không có thư mục
  nào như vậy cần ẩn (`.claude/` nằm trong repo nhưng không phải trang).
