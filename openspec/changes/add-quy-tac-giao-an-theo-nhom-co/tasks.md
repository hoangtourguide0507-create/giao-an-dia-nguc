## 1. Logic thuần

- [ ] 1.1 `planRules`, `ruleSig`, hằng số ngưỡng, chọn bài thay thế cùng nhóm
  - Scenarios: giao-an.goi-y.it-bai, giao-an.goi-y.nhieu-bai, giao-an.goi-y.don-nhom-co, giao-an.goi-y.hai-ba-bai-cung-nhom-on, giao-an.goi-y.bai-thay-the-khong-tinh, giao-an.thay-the.goi-y-cung-nhom
  - Files: index.html (cạnh `dayBalance`), tests/test_quy_tac_giao_an.mjs (mới), tests/chay.sh, sw.js
  - Test: npm run check && bash tests/chay.sh
  - Depends: —
  - UI: —
  - Done when: test Node phủ ngày 0, 2, 3, 8, 9 bài, 3 và 4 bài cùng nhóm, bài thay thế không tính, chữ ký ổn định khi đổi thứ tự; `dayBalance` không đổi kết quả (test_can_vung_co vẫn xanh)

## 2. Hiển thị và bài thay thế

- [ ] 2.1 Chip Gợi ý trên đầu ngày; bộ chọn bài thay thế theo nhóm cơ chính
  - Scenarios: giao-an.goi-y.hv-khong-thay, giao-an.thay-the.khac-nhom-van-luu, giao-an.thay-the.lam-chinh
  - Files: index.html, sw.js, tests/app/plan.spec.mjs
  - Test: npx playwright test plan (local/remote, không chạy trên cloud)
  - Depends: 1.1
  - UI: chip riêng, lời nhắc ghi "gợi ý của app"
  - Done when: HLV thấy chip, HV không thấy; chọn bài thay thế khác nhóm vẫn lưu và có toast

## 3. Nhắc HLV một lần

- [ ] 3.1 `ruleSeen`, giữ bản gửi trong `hubPushPlans`, hộp nhắc, trạng thái "Chưa gửi", nút Gửi ngay
  - Scenarios: sync.giu-ban-gui.lan-dau, sync.giu-ban-gui.van-gui, sync.giu-ban-gui.da-bao-gui-binh-thuong, sync.giu-ban-gui.offline, sync.giu-ban-gui.hv-khong-anh-huong
  - Files: index.html, tests/test_hub_sync.mjs (nếu cần), tests/app/hub.spec.mjs
  - Test: bash tests/chay.sh; npx playwright test hub (local/remote)
  - Depends: 1.1
  - UI: hộp nhắc có Xem giáo án và Vẫn gửi; dòng trạng thái gửi
  - Done when: lần lưu đầu có gợi ý chưa báo thì không gửi, lần sau gửi; không có gợi ý thì gửi như cũ
- [ ] 3.2 Mục nhắc ở Việc cần làm của Phòng HLV cho giáo án đã gửi
  - Scenarios: hlv.nhac-luat.giao-an-da-gui, hlv.nhac-luat.chi-mot-lan, hlv.nhac-luat.goi-y-moi-bao-lai, hlv.nhac-luat.vi-pham-van-gui, hlv.nhac-luat.hv-khong-thay
  - Files: index.html, tests/app/dau-bao-hlv.spec.mjs hoặc tests/app/giaoan-hlv.spec.mjs
  - Test: npx playwright test giaoan-hlv (local/remote)
  - Depends: 1.1
  - UI: mục trong Việc cần làm, chạm mở hồ sơ học viên
  - Done when: báo một lần rồi biến mất; bộ gợi ý mới báo lại; mở dữ liệu bản cũ (không `ruleSeen`) bình thường

## 4. Tri thức

- [ ] 4.1 Căn cứ, tri thức và log
  - Scenarios: —
  - Files: knowledge/domain/giao-an.md, knowledge/domain/vung-co.md, knowledge/data/state-ho-so.md, knowledge/decisions/0009-goi-y-giao-an-theo-doi-chieu-y-khoa.md, knowledge/log.md, index.html (trang Căn cứ)
  - Test: npm run check:okf && openspec validate --all --strict
  - Depends: 2.1, 3.1, 3.2
  - UI: mục Căn cứ ghi nguồn đã mở và chưa mở
  - Done when: quyết định ghi lý do bỏ "5–6 bài" và "không 2 bài cùng nhóm"; `openspec archive` sau khi gộp và main xanh
