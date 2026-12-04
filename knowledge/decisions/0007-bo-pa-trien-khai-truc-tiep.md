---
type: Decision
title: 0007 Bỏ cách duyệt theo phương án (PA), triển khai trực tiếp qua OpenSpec + OKF
description: Không còn nhánh/mã PA, "Duyệt PA-x", "Duyệt lại vX" hay mốc vN; change OpenSpec mã động từ, chủ repo chỉ duyệt proposal, build xong và main xanh thì archive và đẩy main ngay.
tags: [decision, workflow, release, naming]
status: stable
generated: { by: claude-opus-5-5, at: 2026-12-04T08:00:00Z }
verified:
  - { by: human:owner, at: 2026-12-04T08:00:00Z }
---

# Context

Chủ repo, 04/12/2026: "Bỏ hoàn toàn phương pháp duyệt theo phương án (PA), từ bây giờ triển khai
trực tiếp và ánh xạ vào Openspec + OKF". Trước đó mỗi thay đổi là một PA (nhánh `pa-<số>`, lệnh
"Duyệt PA-x", mốc `vN` trong `docs/adr/0001-bo-nhanh-moc.md`); [0005](/decisions/0005-moc-duyet-giu-adr-0001.md)
và [0006](/decisions/0006-gop-cuc-bo-duyet-de-day.md) vừa nối cách đó với orchestra.

# Decision

1. **Không còn PA**: không nhánh hay mã change `pa-<số>`, không lệnh "Duyệt PA-x" hay "Duyệt lại vX",
   không thêm dòng mốc `vN`. Thay đổi là OpenSpec change mã kebab bắt đầu bằng động từ
   (`add-…`, `fix-…`, `change-…`, `remove-…`); mỗi task một nhánh/worktree cục bộ theo orchestra.
2. **Không cấp mã BR mới.** Requirement được nhận diện bằng capability + mã scenario
   `<capability>.<hành-vi>.<biến-thể>`; mã `BR-xx.y` cũ trong chữ requirement giữ để tra cứu.
3. **Cổng duy nhất của chủ repo** là duyệt proposal (BR / kế hoạch) trước khi build.
4. **Triển khai trực tiếp**: build xong → gộp `--no-ff` vào `main` cục bộ → kiểm sau gộp xanh
   (`bash tests/chay.sh`, `openspec validate --all --strict`, `npm run check:okf`) → `openspec archive <id>`
   → `git push origin main` (GitHub Pages tự dựng). Không chờ duyệt trước khi đẩy.
5. **Quay lui**: `git revert -m 1 <merge commit>` trên nhánh, gộp, kiểm xanh, đẩy `main`. Không `push --force`.
6. `docs/adr/0001-bo-nhanh-moc.md` thành lưu trữ chỉ đọc (bảng v1–v47 là lịch sử). Ánh xạ PA cũ →
   capability: [Lịch sử PA](/product/lich-su-pa.md).

# Consequences

- Bản trên Pages là bản `main` mới nhất đã qua kiểm sau gộp; trách nhiệm chất lượng dồn vào bộ
  kiểm tự động và review/QA trong lúc build.
- Hook giữ nguyên: `pre-commit` chặn commit trên `main` (trừ lúc gộp), `pre-push` chỉ cho `main`,
  `post-merge` chạy `bash tests/chay.sh`.
- Tên PA còn trong mã, test (`tests/test_hub_pa33b.mjs`, tiêu đề test) và `thiet-ke/pa*.html` không
  đổi ngay; ghi là nợ dọn trong [Tồn đọng](/product/ton-dong.md).

# Supersedes

[0005 Giữ bảng mốc duyệt vN](/decisions/0005-moc-duyet-giu-adr-0001.md), [0006 Gộp cục bộ, Duyệt PA-x chặn đẩy](/decisions/0006-gop-cuc-bo-duyet-de-day.md); ADR 0001 (lưu trữ).
