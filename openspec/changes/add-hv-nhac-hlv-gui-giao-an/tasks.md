## 1. Máy chủ

- [ ] 1.1 `push-server`: nhận `xin@hv` (HV ghi, HLV 403, id `xin`), báo `hlv` khi bản ghi mới và cách bản trước ≥ 12 giờ
  - Scenarios: sync.xin-giao-an.hv-gui, sync.xin-giao-an.hlv-bi-tu-choi, thong-bao.xin-giao-an.hlv-nhan, thong-bao.xin-giao-an.khong-bao-lai, thong-bao.xin-giao-an.hv-khong-nhan
  - Files: push-server/src/sync.js, push-server/HUONG-DAN.md, tests/test_hub_sync.mjs, tests/test_push_server.mjs
  - Test: bash tests/chay.sh
  - Depends: —
  - UI: —
  - Done when: test phủ HV ghi được, HLV bị 403, id sai bị chặn, không báo lại trong 12 giờ; HUONG-DAN ghi "triển khai Worker trước"

## 2. Máy học viên

- [ ] 2.1 `hubAskPlan`, `askAt`, `askPending`, thử lại, nút trên màn chờ
  - Scenarios: giao-an.nhac-hlv.hv-bam-nut, giao-an.nhac-hlv.khoa-12-gio, giao-an.nhac-hlv.mat-mang, giao-an.nhac-hlv.co-giao-an-het-nut, giao-an.nhac-hlv.may-chua-vai-khong-nut, sync.xin-giao-an.offline, sync.xin-giao-an.may-chu-cu, sync.xin-giao-an.may-chua-vai
  - Files: index.html (`waitPlanHtml`, cạnh `hubPainPush`, bộ xử lý nhấn), sw.js, tests/test_nhac_giao_an.mjs (logic thuần giới hạn 12 giờ, mới), tests/chay.sh
  - Test: npm run check && bash tests/chay.sh
  - Depends: 1.1
  - UI: nút "Nhắc HLV gửi giáo án" và dòng trạng thái trên màn chờ
  - Done when: test Node phủ trong/ngoài 12 giờ, offline, `askPending`; máy chưa vai không có nút

## 3. Máy HLV

- [ ] 3.1 Nhận `xin@hv`, `planAsk`, mục Việc cần làm
  - Scenarios: hlv.cho-giao-an.hien-muc, hlv.cho-giao-an.gui-xong-het-muc, hlv.cho-giao-an.hv-khong-thay, thong-bao.xin-giao-an.tat-cong-tac
  - Files: index.html (vòng kéo `/s/doi`, `hubApplyAsk`, Việc cần làm), tests/app/dau-bao-hlv.spec.mjs hoặc tests/app/giaoan-hlv.spec.mjs
  - Test: npx playwright test giaoan-hlv (local/remote, không chạy trên cloud)
  - Depends: 1.1
  - UI: mục trong Việc cần làm, chạm mở hồ sơ học viên
  - Done when: mục hiện đúng, biến mất khi gửi giáo án có ngày tập; mở dữ liệu bản cũ (không `planAsk`) bình thường

## 4. Playwright và tri thức

- [ ] 4.1 Test luồng HV → HLV và cập nhật tri thức
  - Scenarios: giao-an.nhac-hlv.hv-bam-nut, hlv.cho-giao-an.hien-muc
  - Files: tests/app/hub.spec.mjs, knowledge/domain/thong-bao.md, knowledge/domain/dong-bo.md, knowledge/data/may-chu-rec.md, knowledge/log.md
  - Test: npx playwright test hub (local/remote); bash tests/chay.sh && npm run check:okf && openspec validate --all --strict
  - Depends: 2.1, 3.1
  - UI: —
  - Done when: HV bấm thì HLV có mục trong Phòng HLV; tri thức ghi loại bản ghi mới; `openspec archive` sau khi gộp và main xanh
