---
type: Decision
title: 0001 Giữ kiến trúc một file, chuẩn hoá quy trình
description: Giữ index.html một file, sw.js, push-server/ và lưu trữ IndexedDB như hiện có; chấp nhận lệch khỏi stack mặc định của orchestra.
tags: [decision, stack, override]
status: stable
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
verified:
  - { by: human:owner, at: 2026-12-04T06:00:00Z }
---

# Context

Orchestra có stack mặc định cho PWA mini app (Vite, TypeScript strict, Preact, Tailwind v4,
Dexie, không backend, build vào `docs/`). App này đã chạy thật từ tháng 10/2026 với kiến trúc
khác: một file `index.html` (HTML + CSS + một IIFE), `sw.js` viết tay, dữ liệu IndexedDB qua lớp
`LDB` tự viết, có máy chủ Cloudflare Worker (`push-server/`) cho đồng bộ HLV ⇄ học viên và Web
Push. Chủ repo chọn phương án "Giữ code, chuẩn hoá quy trình" ngày 04/12/2026 (qua orchestrator).

# Decision

1. Giữ nguyên `index.html`, `sw.js`, `push-server/` và bộ test như hiện có; change
   `setup-openspec-okf` không sửa mã nguồn hay test.
2. Các điểm lệch được chấp nhận (override stack mặc định):
   - Không Vite / TypeScript / Preact / Tailwind / Dexie; không bước build.
   - Có backend: `push-server/` (Cloudflare Worker + Durable Object, SQLite) do HLV triển khai;
     `PUSH_SERVER` dựng sẵn trong `index.html`.
   - Lưu trữ: IndexedDB `so-ta` (store `kv`, `photos`) qua `LDB`, không phải Dexie; localStorage
     chỉ giữ `gadn-skin`. (Lưu ý: tóm tắt ban đầu ghi "localStorage" — thực tế dữ liệu chính ở
     IndexedDB, xem [IndexedDB](/data/indexeddb.md).)
   - Không có outbox chung; mỗi loại dữ liệu có cờ "đã gửi" riêng (`state.sync.sent`,
     `state.sync.ct`) — xem [Đồng bộ](/domain/dong-bo.md).
   - UI không dùng Tailwind/fluid tokens của orchestra; dùng biến CSS của 2 giao diện — [Giao diện](/ui/giao-dien.md).
   - Không có icon SVG do SA vẽ theo `iconography.md`; icon nằm trong `ICON` của `index.html`.
3. Spec mới không bị cấm cần máy chủ: tính năng có thể dùng `push-server/` nếu change ghi rõ
   hành vi khi không có mạng / máy chủ cũ.

# Consequences

- Dev sửa thẳng `index.html`; mỗi lần đổi phải tăng `CACHE` trong `sw.js`.
- Test logic thuần viết bằng Node gọi hàm trích từ `index.html` (mẫu `tests/test_*.mjs`); test
  giao diện bằng Playwright.
- Rủi ro VD-21 (file quá lớn, xung đột khi nhiều dev cùng sửa) còn nguyên: TL nên chia task theo
  khối hàm và tránh hai task song song cùng sửa một khối.
- Muốn tách module hay đổi stack phải có quyết định mới thay quyết định này.

# Supersedes

Không có (quyết định đầu tiên của bundle).
