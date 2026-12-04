## 1. Logic thuần

- [ ] 1.1 `secGroups`, điền `sec` từ thư viện/vùng, chuẩn hoá khi nhận gói
  - Scenarios: giao-an.nhom-co.tu-dien-thu-vien, giao-an.nhom-co.bai-cu-suy-ra, giao-an.nhom-co.mo-du-lieu-cu
  - Files: index.html (`secOf` kề cận, `secGroups`, `SYNC_STRUCT`, chuẩn hoá bài khi nhận), tests/test_nhom_co_phu.mjs (mới), tests/chay.sh, sw.js
  - Test: npm run check && bash tests/chay.sh
  - Depends: —
  - UI: —
  - Done when: test Node phủ bài thư viện, bài cũ không `sec`, bài cô lập, giới hạn 3 nhóm, `sec` ngoài `MUSCLES` bị bỏ; không đổi kết quả `dayLoad`

## 2. Giao diện

- [ ] 2.1 Chip nhóm cơ phụ trong form bài và dòng "Chính · Phụ" trên thẻ bài
  - Scenarios: giao-an.nhom-co.hlv-sua-phu, giao-an.nhom-co.hv-chi-doc
  - Files: index.html (form bài, thẻ bài, bảng Mức tạ), sw.js
  - Test: npx playwright test plan (local/remote, không chạy trên cloud)
  - Depends: 1.1
  - UI: chip chọn nhiều tối đa 3, theo kiểu chip hiện có
  - Done when: HLV sửa và lưu được, HV không có ô sửa, giao diện không vỡ khổ iPhone 13

## 3. Đồng bộ và tri thức

- [ ] 3.1 Kiểm đồng bộ `sec` và cập nhật tri thức
  - Scenarios: giao-an.nhom-co.dong-bo.offline
  - Files: tests/test_dedupe_plan.mjs (nếu so sánh bài), tests/app/giaoan-hlv.spec.mjs, knowledge/domain/bai-tap.md, knowledge/data/state-ho-so.md, knowledge/log.md
  - Test: bash tests/chay.sh && npm run check:okf && openspec validate --all --strict
  - Depends: 1.1, 2.1
  - UI: —
  - Done when: giáo án có `sec` sang máy HV đúng, app không có `sec` mở bình thường; tri thức ghi trường mới
