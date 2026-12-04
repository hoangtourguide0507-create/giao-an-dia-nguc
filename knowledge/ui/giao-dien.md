---
type: UI Pattern
title: Giao diện, màu và hiệu ứng
description: Hai giao diện Hổ Phách và Đen Tuyền bằng biến CSS, quy tắc hiệu ứng, thư viện lớp hiệu ứng có sẵn và gu của chủ repo.
tags: [ui, theme, motion]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: agent-ux-ui
    resource: ../../.claude/agents/ux-ui.md
---

# Token

- Hai giao diện: **Hổ Phách** `amber` (mặc định, tối ấm nhấn cam) và **Đen Tuyền** `gold` (đen OLED nhấn vàng); token ở đầu `<style>` (`:root` và `:root[data-skin="gold"]`); `--gold*`, `--acc-rgb` là màu nhấn; thẻ vé dùng `--tix-*`.
- Phông: Be Vietnam Pro (Google Fonts, 400–800), biến `--font`, `--font-d`.
- Chỉ dùng biến token, không màu cứng; CSS mới thêm thành khối cuối `<style>` có tiêu đề `/* ===== <change-id>: … ===== */`; không dùng `!important`.

# Chuyển động

- Mọi chuyển động dưới `:root[data-anim="on"]`; JS kiểm `animOn()`; tôn trọng `prefers-reduced-motion` và nút Tắt hiệu ứng.
- Chỉ animate `transform`, `opacity`, `filter` hoặc biến `@property`; không animate kích thước/vị trí hay `box-shadow` liên tục.
- Hiệu ứng lặp vô hạn: ít phần tử, nhịp ≥ 1,4 s.
- Lớp có sẵn (dùng lại trước khi viết mới): `.beam` (viền sáng chạy), `.tix` (thẻ vé + sao `tixStars`), `.shine`, `.livedot`, `.fin*` (màn chúc mừng: `ember`, `flick`, `finpop`, `finrise`), `countUp`, `prSlam`.
- Bảng token chuyển động theo `wireframes-motion.md` của orchestra chưa có: tạo `knowledge/ui/motion.md` ở change UI đầu tiên, rút từ CSS hiện có.

# Gu chủ repo

Tối, nhấn vàng/cam, cảm giác app thành viên phòng gym cao cấp; chữ tiếng Việt rõ, nút to dễ bấm khi đang tập; hiệu ứng "có hồn" nhưng không rối mắt; set, kg, rep luôn dễ đọc nhất. Đổi bố cục lớn thì đề xuất trước.

# Kiểm tra

Playwright khung 390×844 (và 360 px), chụp cả 2 giao diện, tự xem chữ tràn, nút đè, tương phản. Mockup tham khảo: `thiet-ke/mockup-thiet-ke-lai.html`, `thiet-ke/demo-can-vung-co.html`.
