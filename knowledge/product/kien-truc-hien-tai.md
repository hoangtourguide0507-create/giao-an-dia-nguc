---
type: Architecture
title: Kiến trúc hiện tại (as-is)
description: Bản đồ module, kho dữ liệu, luồng chính, kiểm thử và nợ kỹ thuật của app trên main tại mốc v47 (commit 41d2051).
tags: [architecture, as-is, discovery]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
stale_after: 2027-03-04T00:00:00Z
sources:
  - id: sa
    resource: ../../docs/SA.md
---

# Phạm vi

Ảnh chụp `main` tại commit `2f522b6` (mốc v47 = `41d2051`, [PA-62](/product/lich-su-pa.md)), CACHE `gadn-v101`
(`sw.js` dòng 1). Lịch sử thay đổi: [Lịch sử PA](/product/lich-su-pa.md); chi tiết kỹ thuật cũ ở [SA tổng cũ](../../docs/SA.md) (đã lưu trữ).

# Thành phần

| Thành phần | File | Ghi chú |
|---|---|---|
| App | `index.html` (~6.400 dòng, ~860 KB) | `<style>` 2 giao diện, khung HTML, 2 thư viện nhúng (qrcode-generator 1.4.4, jsQR 1.4.0), script chính là một IIFE `'use strict'` |
| Service worker | `sw.js` (47 dòng) | `CACHE = 'gadn-v101'`; vỏ app `SHELL`; network-first cho trang, cache-first cùng nguồn, font Google stale-while-revalidate, bỏ qua `.bin`; `push`, `notificationclick` |
| PWA | `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | `display: standalone` |
| Gói hình offline | `exdb-1.bin`, `exdb-2.bin` | định dạng GAP1 — [Thư viện hình](/data/thu-vien-hinh.md) |
| Máy chủ | `push-server/src/index.js` (Web Push, Durable Object `Hub`), `sync.js` (đồng bộ `/s/*`), `admin.js` (báo cáo giáo án chỉ đọc), `dedupe.js` | Cloudflare Worker của HLV; `push-server/HUONG-DAN.md` |
| Thiết kế tham khảo | `thiet-ke/mockup-thiet-ke-lai.html`, `thiet-ke/demo-can-vung-co.html` | không phát hành |
| Kiểm thử | `tests/`, `scripts/check-syntax.mjs`, `scripts/serve.mjs`, `playwright.config.mjs` | xem dưới |

# Khối trong script chính (tìm theo tên, không theo số dòng)

Tiện ích (`$`, `esc`, `uid`, `fmt`, `e1rm`) → dữ liệu nền (`MUSCLES`, `TYPES`, `LIB2`, `SAMPLE`,
`BW`, `TPLS`) → lưu trữ (`LDB`, `loadState`, `migrateEx`, `save` trễ 300 ms, `flush`) → truy vấn
(`exHistory`, `baseKg`) → chu kỳ & gợi ý (`cycleInfo`, `suggest*`, `incFor`, `roadmap`) → giao
diện chung (`render`, `SKINS`, `renderNav`, `renderHeader`) → hồi phục (`muscleLoad`, `recOf`,
`recommend`) → Trang chủ & buổi tập (`viewHome`, `viewSession`, `warmSets`, `dropKgs`,
`adjustLaterSets`, `restNext`) → nghỉ & thông báo (`startRest`, `notifyRestEnd`, `schedulePush`,
`pushRegister`) → Lịch tập (`viewPlan`, `dayBalance`, `neglected`) → Tiến độ (`periodStats`,
`strengthCompare`, `sessStats`, `sessKcal`) → Cơ thể (`viewBody`) → Tài khoản (`viewMore`) →
người tập & HLV (`viewTeam`, `weekPlanSheet`) → đồng bộ (`hubSync`, `hubFlush`, `hubPull`,
`hubApplyPlan`, `syncMerge`, `cleanPkg`, `ctApply`) → sheet/toast → bảng `handlers` (uỷ quyền
`data-act`) → khởi động. `window.__sota` lộ hàm thuần cho test (VD-30).

# Kho dữ liệu

- IndexedDB `so-ta` v1: store `kv` (hồ sơ, trạng thái từng hồ sơ `state` / `state:<pid>`) và
  store `photos` (ảnh, hình minh hoạ `exdb:*`, video `vid:*`) — [IndexedDB](/data/indexeddb.md),
  [Trạng thái hồ sơ](/data/state-ho-so.md) (lược đồ `v: 3`).
- localStorage: chỉ `gadn-skin` (tô màu trước khi IndexedDB mở).
- Máy chủ: bảng SQLite của Durable Object (`tv`, `tb`, `rec`, `meta`, ảnh) — [Bản ghi máy chủ](/data/may-chu-rec.md).

# Luồng chính

1. Khởi động: mở IndexedDB → nạp hồ sơ → `loadState` (chuyển đổi dữ liệu cũ) → `render` → sau
   1,6 s `hubSync` → `pushRegSoon` → tự mở kế hoạch tuần → đăng ký service worker (chỉ https).
2. Buổi tập: `startSession` → set ✓ → `startRest` → `finishSummary` → `saveSession` →
   `finishFx` → `hubFlushSoon` — [Buổi tập](/domain/buoi-tap.md).
3. Đồng bộ: `hubSync` mỗi 20 giây khi app hiện, khi mở app, `online`, quay lại app —
   [Đồng bộ](/domain/dong-bo.md).

# Kiểm thử (đếm ngày 04/12/2026)

- `bash tests/chay.sh` (cổng bắt buộc, ~1,5 giây, chỉ Node): 16 bước — cú pháp, `sw.js`
  (`tests/sw/*.test.mjs`), máy chủ (`test_push_server`, `test_hub_sync`, `test_hub_anh_passkey`,
  `test_dedupe_plan`) và 10 test logic thuần BR-39 … BR-50. Xanh.
- Playwright `tests/app/*.spec.mjs`: 29 file, 248 khai báo `test(`, 0 `fixme`; Chromium khung
  iPhone 13, đồng hồ giả 21/10/2026 09:00 +07; fixture `hub` chạy `push-server/src/index.js`
  thật (`tests/hub_server.mjs`). Không chạy trong cổng; theo file liên quan.

# Nợ kỹ thuật và việc dở

Danh sách mở ở [Tồn đọng](/product/ton-dong.md). Nổi bật: một file rất lớn (VD-21), chưa có CI
(VD-22), bảng BR → test trong SA cũ còn nhắc file test đã xoá (`drive.spec.mjs`,
`backup.spec.mjs`, `syncfile.spec.mjs`, `account.spec.mjs`, `share.spec.mjs`, `cloud.spec.mjs`),
`docs/SA.md` §9 còn ghi `gadn-v53`. Không có change OpenSpec nào đang dở; epic cuối
`docs/epics/2026-12-02.md` ([PA-61](/product/lich-su-pa.md), [PA-62](/product/lich-su-pa.md)) đã duyệt.
