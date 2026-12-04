---
type: Playbook
title: Quy trình một thay đổi (OpenSpec change, triển khai trực tiếp)
description: Từ yêu cầu của chủ repo tới main - proposal được duyệt, design, tasks, nhánh task cục bộ, gộp, kiểm, archive, đẩy main.
tags: [playbook, workflow, openspec]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T08:00:00Z }
---

# Các bước

1. **Proposal**: `openspec/changes/<id>/proposal.md` — Why, What changes, Wireframes (nếu có UI), Impact (capability, dữ liệu cũ, offline, vai, ngoài phạm vi). Mã change kebab bắt đầu bằng động từ: `add-…`, `fix-…`, `change-…`, `remove-…`. Không cấp mã BR mới; requirement nhận diện bằng capability + mã scenario. → **Cổng duy nhất: chủ repo duyệt proposal.**
2. **Design**: `design.md` (+ `ui.md`), delta spec `specs/<capability>/spec.md` (ADDED / MODIFIED / REMOVED). Con số chuyên môn qua `kiem-chung-y-khoa`.
3. **Tasks**: `tasks.md` (Scenarios, Files, Test, Done when; có bước tăng `CACHE`). `openspec validate <id> --strict`; commit tài liệu change lên `main`.
4. **Build**: mỗi task một nhánh/worktree **cục bộ** rẽ từ `main`; TDD — test đỏ trước (tên chứa mã scenario), rồi code; `bash tests/chay.sh` xanh; Playwright file liên quan nếu đụng giao diện (không chạy trên cloud). Review/QA xong thì gộp `--no-ff` vào `main`; hook post-merge chạy `bash tests/chay.sh`.
5. **Xem thử** trên máy khi cần: `PORT=<cổng> node scripts/serve.mjs` trong worktree.
6. **Phát hành trực tiếp**: archive → đẩy `main` — [Phát hành](/playbooks/phat-hanh.md). Quay lui bằng `git revert -m 1`.

Sửa lỗi nhỏ: change `fix-<tên>` chỉ có tasks (thêm delta spec khi thiếu scenario); proposal ngắn vẫn cần chủ repo đồng ý.
Lịch sử cách làm cũ: [Lịch sử PA](/product/lich-su-pa.md), [Quyết định 0007](/decisions/0007-bo-pa-trien-khai-truc-tiep.md).
