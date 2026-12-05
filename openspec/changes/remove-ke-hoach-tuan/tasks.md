## 1. Gợi ý tăng theo rep

- [x] 1.1 `suggestBase` → `suggestDouble`; luật Hỏng rep; chữ BẮT ĐẦU; xoá `suggestLinear`, `PACE`, `roadmap`; `suggest` = `suggestRaw`; `isDeload` theo chu kỳ
  - Scenarios: goi-y-ta.rep.tang, goi-y-ta.rep.khong-theo-tuan, goi-y-ta.rep.chua-du-rep, goi-y-ta.rep.sap-tang, goi-y-ta.rep.hong, goi-y-ta.rep.giu
  - Files: index.html, sw.js (CACHE v108), tests/test_tang_theo_rep.mjs (mới), tests/chay.sh
  - Test: npm run check && bash tests/chay.sh
  - Done when: test Node xanh, `tests/test_tang_ta.mjs` vẫn xanh

## 2. Gỡ Kế hoạch tuần và lộ trình

- [x] 2.1 Gỡ bảng, banner, handler `wp-*`, `coach-plan`, Ưu tiên nhóm cơ, CSS; Phòng HLV ô "bài nên lên tạ"; form bài luôn có Rep tối đa; bỏ lộ trình ở form và chi tiết bài
  - Scenarios: trang-chu.viec.khong-ke-hoach-tuan, hlv.phong.khong-duyet-ke-hoach, tien-do.bai.khong-lo-trinh, giao-an.rep.toi-da-luon-hien
  - Files: index.html
  - Test: tests/test_tang_theo_rep.mjs (kiểm mã không còn `weekPlanSheet`, `wpBanner`, `roadmap`…)
  - Done when: không còn định danh của tính năng trong `index.html`

## 3. Dữ liệu cũ

- [x] 3.1 `mig32`, `mig29` không đổi `progMode`, `freshState` mặc định `double`
  - Scenarios: du-lieu-cu.mig32.chuyen, du-lieu-cu.mig32.mot-lan
  - Files: index.html, tests/test_tang_theo_rep.mjs
  - Done when: test migration xanh

## 4. Dọn test

- [x] 4.1 Xoá `tests/app/weekplan.spec.mjs` và các khối test riêng của tính năng đã gỡ (`suggest.spec` tăng theo tuần / kế hoạch tuần / lộ trình, `edge.spec` tuần ưu tiên)
- [ ] 4.2 Sửa các test Playwright còn nhắc tính năng đã gỡ (VD-37) — **chưa làm: môi trường cloud không viết/chạy Playwright**; làm trên local
  - Test: npx playwright test home profiles progress plan suggest settings giaoan-hlv misc

## 5. Tài liệu

- [x] 5.1 Quyết định 0011; `goi-y-ta.md`, `chu-ky.md`, `state-ho-so.md`, `kien-truc-hien-tai.md`, `ton-dong.md` (bỏ VD-28, thêm VD-37), `index.md`, `log.md`
