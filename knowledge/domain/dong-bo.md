---
type: Domain Concept
title: Đồng bộ
description: Cơ chế gửi và kéo dữ liệu giữa máy và máy chủ Cloudflare của HLV - lúc nào chạy, gộp thế nào, lỗi xử lý ra sao.
tags: [domain, sync]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-sync
    resource: /openspec/specs/sync/spec.md
---

# Đồng bộ

- **Lúc chạy** (`hubSync`): 1,6 s sau khi mở app, khi `online`, khi app hiện lại, mỗi 20 giây khi app hiện; `save()` gọi `hubFlushSoon`/`hubPlanSoon` (trễ 1,5 s).
- **Không có outbox chung**: mỗi loại dữ liệu tự nhớ đã gửi gì — buổi: `state.sync.sent[id] = hubRev`; xoá: `syncDel.s` → `state.sync.gone`; cơ thể: `state.sync.ct`; giáo án: băm `settings.sync.planH[mã]`. Mất mạng thì giữ nguyên để lần sau gửi lại (đây là hành vi "offline → resync").
- **Gửi**: `POST /s/ghi` tối đa 20 bản/lần; `backfill: true` khi gửi bù (không báo HLV).
- **Kéo**: `GET /s/doi?since=<seq>` có phân trang; `hubApplySession` (bản mới hơn thắng, `cleanPkg` làm sạch), `hubApplyPlan` (HV: thay hẳn bằng giáo án HLV), `ctApply` (cơ thể).
- **Gộp**: buổi theo mã, bản `t` mới hơn thắng; buổi khác mã cùng ngày giữ cả hai; xoá thắng nếu không cũ hơn bản sửa (theo đồng hồ hai máy — lệch giờ lớn có thể sai).
- **Lỗi**: mất mạng → thử lại; 401/403 → `settings.sync.loi`, chặn gọi 5 phút (`hubHold`), báo đỏ ở thẻ đồng bộ.
- Máy chủ và bản ghi: [Máy chủ đồng bộ](/data/may-chu-rec.md); chiều dữ liệu: [Hướng dữ liệu](/domain/huong-du-lieu.md).

Hành vi kiểm thử được: `openspec/specs/sync/spec.md`.
