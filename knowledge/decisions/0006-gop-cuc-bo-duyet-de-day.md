---
type: Decision
title: 0006 Gộp vào main cục bộ trước, "Duyệt PA-x" chỉ chặn việc đẩy main; đặt tên change
description: Task gộp vào main trên máy khi review/QA xong; lệnh "Duyệt PA-x" là cổng đẩy main lên GitHub; change id pa-<số>-<động-từ>-<tên> từ PA-63, mã BR mới từ BR-51.
tags: [decision, workflow, release, naming]
status: deprecated
generated: { by: claude-opus-5-5, at: 2026-12-04T06:00:00Z }
verified:
  - { by: human:owner, at: 2026-12-04T06:00:00Z }
---

> **Đã thay bằng [Quyết định 0007](/decisions/0007-bo-pa-trien-khai-truc-tiep.md) (04/12/2026).** Giữ lại làm lịch sử.

# Context

Trước 04/12/2026, nhánh `pa-*` chỉ được gộp vào `main` khi chủ repo nhắn "Duyệt PA-x", nên `main`
không bao giờ chứa việc chưa duyệt. Với orchestra, nhánh task chỉ ở máy
([Quyết định 0002](/decisions/0002-hook-chi-day-main.md)) và được gộp vào `main` để chạy kiểm
tra sau gộp. Chủ repo trả lời "Đồng ý" ngày 04/12/2026.

# Decision

1. Nhánh task của một change gộp vào `main` **cục bộ** (`git merge --no-ff`) khi review/QA xong;
   hook post-merge chạy `bash tests/chay.sh`.
2. "Duyệt PA-x" là **cổng deploy**: chỉ sau lệnh này mới `git push origin main`, rồi ghi mốc vN
   ([Quyết định 0005](/decisions/0005-moc-duyet-giu-adr-0001.md)).
3. Hook `pre-commit` (orchestrator cài lại trong `.git/hooks/`) chặn commit trực tiếp trên `main`,
   trừ lúc đang gộp.
4. Đặt tên: change `pa-<số>-<động-từ>-<tên>`, số PA tiếp từ 63; việc ngoài PA `fix-<tên>`,
   `setup-<tên>`; mã BR mới tiếp từ BR-51 (chủ repo "Đồng ý cả hai").

# Consequences

- `main` cục bộ có thể đi trước `origin/main` với việc chưa duyệt; bản trên GitHub Pages luôn là
  bản đã duyệt. Không ghi mốc vN cho `main` chưa đẩy.
- Nếu chủ repo không duyệt một change đã gộp cục bộ: hoàn tác bằng `git revert -m 1 <merge>` trên
  nhánh rồi gộp lại, trước lần đẩy kế tiếp.
- Hai change gộp cục bộ cùng chờ duyệt sẽ được đẩy cùng lúc; khi chỉ duyệt một, phải revert cái kia trước khi đẩy.

# Supersedes

Quy tắc "nhánh `pa-*` chỉ gộp vào `main` khi có Duyệt PA-x" của CLAUDE.md cũ và ADR 0001 điểm 4.
