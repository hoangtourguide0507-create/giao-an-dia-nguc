---
type: Decision
title: 0003 Chuyển tài liệu sang OpenSpec + OKF, giữ file cũ để tra
description: BR.md thành openspec/specs theo capability, SA.md thành bundle knowledge/, mỗi thay đổi là một OpenSpec change; docs cũ lưu trữ chỉ đọc.
tags: [decision, docs, openspec, okf, workflow]
status: stable
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
verified:
  - { by: human:owner, at: 2026-12-04T06:00:00Z }
---

> Điểm 4 (đặt tên `pa-<số>`, mã BR mới) và phần nói về "Duyệt PA-x" đã thay bằng [Quyết định 0007](/decisions/0007-bo-pa-trien-khai-truc-tiep.md) (04/12/2026).

# Context

Quy trình cũ (từ 21/10/2026): BR → BA → chủ repo xác nhận → test → code, ghi vào epic theo ngày
(`docs/epics/YYYY-MM-DD.md`); `docs/BR.md` và `docs/SA.md` phải phản ánh `main`. Hai file đã dài
(~100 KB BR), lẫn yêu cầu đã bỏ và bản sửa chồng (BR-05.3–05.5 ghi hai lần). Chủ repo chọn
"Chuyển hẳn, giữ file cũ để tra" ngày 04/12/2026.

# Decision

1. Hành vi hiện tại: `openspec/specs/<capability>/spec.md` (23 capability). Mỗi requirement
   ghi mã `BR-xx.y` gốc; scenario có mã `<capability>.<hành-vi>.<biến-thể>`. BR đã bỏ không
   thành requirement, chỉ ghi ở [Tồn đọng](/product/ton-dong.md).
2. Kiến trúc, khái niệm, dữ liệu, quyết định, playbook: bundle OKF `knowledge/`
   (`npm run check:okf`).
3. Mỗi thay đổi = một change `openspec/changes/<id>/` với `proposal.md` (thay BR của epic),
   `design.md` (+ `ui.md` khi có giao diện; thay SA của epic), `tasks.md`, delta spec. Change xong
   thì archive vào `openspec/changes/archive/`, delta gộp vào main specs.
4. Đặt tên change: `pa-<số>-<động-từ>-<tên>` (ví dụ `pa-63-add-ghi-chu-buoi`), số PA tiếp từ 63,
   để "Duyệt PA-63" vẫn chỉ đúng một change. Change nền tảng không phải PA (như
   `setup-openspec-okf`) không mang số. Mã BR mới tiếp từ BR-51 (chủ repo đồng ý, [Quyết định 0006](/decisions/0006-gop-cuc-bo-duyet-de-day.md)).
5. `docs/BR.md`, `docs/SA.md`, `docs/epics/`, `docs/VAN-DE-VA-CHIEN-LUOC.md` giữ nguyên, có
   banner "đã lưu trữ, chỉ đọc" trỏ sang nơi mới. Không sửa nội dung cũ.
6. ADR `docs/adr/0001-bo-nhanh-moc.md` vẫn dùng — [Quyết định 0005](/decisions/0005-moc-duyet-giu-adr-0001.md).

# Consequences

- Định nghĩa "xong" của một change: `openspec validate <id> --strict` và
  `openspec validate --specs --strict` xanh, `npm run check:okf` xanh, `bash tests/chay.sh` xanh,
  test có tên chứa mã scenario.
- Test hiện có chưa mang mã scenario mới (chỉ có mã BR); test mới/sửa từ nay ghi cả hai.
- Một số dòng BR cũ đã lệch code (ví dụ nhắc sao lưu trong Việc cần làm); spec ghi theo hành vi
  hiện tại và nêu lệch trong [Tồn đọng](/product/ton-dong.md).

# Supersedes

Quy trình trong `docs/README.md` cũ (epic theo ngày, BR.md/SA.md phản ánh main).
