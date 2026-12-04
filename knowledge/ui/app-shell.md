---
type: UI Pattern
title: Vỏ app và điều hướng
description: Bố cục một cột cho điện thoại - đầu trang, #view, thanh nghỉ, thanh dưới 5 mục, sheet, hộp báo, toast.
tags: [ui, layout, navigation]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-app-shell
    resource: /openspec/specs/app-shell/spec.md
---

# Bố cục

- Khung HTML trong `index.html`: đầu trang (lời chào, ngày, chip chu kỳ, chuông) → `#view` (vẽ lại bằng chuỗi HTML theo `ui.tab`) → thanh nghỉ → thanh dưới `#nav-bar` → `#sheet` (mọi form/hộp thoại, `openSheet`/`closeSheet`/`confirmSheet`) → `#alarm` (hết giờ nghỉ) → `#toast`.
- Thanh dưới 5 mục cố định: Trang chủ (`home`) · Lịch tập (`plan`) · nút Tập tròn giữa (`today`) · Tiến độ (`week`, tab con Sức mạnh / Cơ thể / Ảnh) · Tài khoản (`more`, danh mục → trang con).
- Thiết kế cho điện thoại (khung test 390×844, khổ hẹp 360 px, `@media (max-width:360px|370px)`); dùng `env(safe-area-inset-*)`. Không có bố cục PC riêng (khác mặc định orchestra, xem [Quyết định 0001](/decisions/0001-giu-kien-truc-mot-file.md)).
- Popup: nút × góc phải, kéo xuống > 90 px để đóng, nút quay lại đóng popup trước (`pushPop`/`popDone`/`popstate`).
- Sự kiện: mọi nút `data-act="<tên>"` → `handlers[<tên>]`; ô nhập `data-bind`. Trong buổi tập chỉ vẽ lại một thẻ bài (`refreshExCard`).
- Chữ không chọn được (`user-select: none`), trừ ô nhập.
