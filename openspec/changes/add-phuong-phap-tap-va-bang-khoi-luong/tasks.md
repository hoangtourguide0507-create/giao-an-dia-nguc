## 1. Logic thuần

- [ ] 1.1 Hàm bảng khối lượng: `rungsOf`, `snapRung`, `nextRung`, `prevRung`, `defaultDbRungs`, kiểm tra bảng hợp lệ
  - Scenarios: phuong-phap-tap.bang.ta-tay-mac-dinh, phuong-phap-tap.bang.khong-hop-le, phuong-phap-tap.bang.tu-do
  - Files: index.html (cạnh `roundStep`), tests/test_bang_khoi_luong.mjs (mới), tests/chay.sh, sw.js
  - Test: npm run check && bash tests/chay.sh
  - Depends: —
  - UI: —
  - Done when: test Node phủ bảng rỗng/trùng/âm/0, hoà khi làm tròn, ngoài biên trên và dưới; không đổi kết quả khi không có bảng
- [ ] 1.2 `incFor`, `warmSets`, `suggest*` bám bảng; nhập tay giữ nguyên
  - Scenarios: phuong-phap-tap.goi-y.tang-mot-muc, phuong-phap-tap.goi-y.khoi-dong-theo-bang, phuong-phap-tap.goi-y.nhap-tay-giu-nguyen, phuong-phap-tap.goi-y.tay-tu-do-nap-nho, phuong-phap-tap.bai.cu-khong-doi
  - Files: index.html, tests/test_bang_khoi_luong.mjs, tests/test_tang_ta.mjs, tests/test_khoi_dong.mjs
  - Test: bash tests/chay.sh
  - Depends: 1.1
  - UI: —
  - Done when: kết quả bài không bảng khớp từng số với test cũ; bài có bảng chỉ ra mức trong bảng; set khởi động dưới mức nhỏ nhất ghi "Nhẹ nhất"

## 2. Dữ liệu và nấc mới

- [ ] 2.1 Trường `method`, `mname`, `machines`, `machinePick`; mặc định phương pháp từ tên; nấc tạ đơn 2,5 kg cho bài mới và giáo án mẫu
  - Scenarios: phuong-phap-tap.bai.mac-dinh-tu-ten, phuong-phap-tap.may.giao-an-moi-khong-ghi-de, giao-an.them-bai.ghep-ten, giao-an.nac.theo-dung-cu, khoi-dau.mau.bon-ngay
  - Files: index.html (`normState`, chuẩn hoá bài khi nhận, `SYNC_STRUCT`, thêm bài, `TPLS`), tests/test_tai_nha.mjs, tests/app/onboarding.spec.mjs, tests/app/plan.spec.mjs
  - Test: bash tests/chay.sh; npx playwright test onboarding plan (local/remote)
  - Depends: 1.1
  - UI: —
  - Done when: `grep -rn "step: 2\b" tests/` chỉ còn test bài cũ; mở dữ liệu bản cũ (không `method`, không `machines`) bình thường; `plan@hlv` không xoá `machinePick`

## 3. Máy chủ và đồng bộ

- [ ] 3.1 `push-server`: thêm `may@hv`, `may-chon@hv`
  - Scenarios: phuong-phap-tap.dong-bo.sai-phia
  - Files: push-server/src/sync.js, push-server/HUONG-DAN.md, tests/test_hub_sync.mjs
  - Test: bash tests/chay.sh
  - Depends: —
  - UI: —
  - Done when: HV gửi và đọc lại được, HLV gửi bị 403, id `may-chon` cố định, ghi chú "triển khai Worker trước" trong HUONG-DAN
- [ ] 3.2 App gửi, nhận, xoá, lấy lại máy tập
  - Scenarios: phuong-phap-tap.dong-bo.offline, phuong-phap-tap.dong-bo.resync-may-moi, phuong-phap-tap.dong-bo.hlv-chi-doc, phuong-phap-tap.dong-bo.may-chua-vai
  - Files: index.html (`CT_KIND`, `ctApply`, `ctGone`, `ctNeed`), tests/app/hub.spec.mjs hoặc tests/app/huong-du-lieu.spec.mjs
  - Test: npx playwright test hub huong-du-lieu (local/remote)
  - Depends: 2.1, 3.1
  - UI: —
  - Done when: mất mạng không báo lỗi và gửi lại khi có mạng; máy mới lấy lại đủ; máy chưa vai không gửi

## 4. Giao diện

- [ ] 4.1 Chọn phương pháp (HLV), bảng Máy tập và chọn máy (HV)
  - Scenarios: phuong-phap-tap.bai.hv-chi-xem, phuong-phap-tap.may.chon-nho, phuong-phap-tap.may.xoa-may-dang-chon
  - Files: index.html, sw.js, tests/app/plan.spec.mjs (hoặc tests/app/may-tap.spec.mjs mới)
  - Test: npx playwright test may-tap plan (local/remote)
  - Depends: 2.1, 1.2
  - UI: hàng chọn máy ở bảng Mức tạ; sheet Máy tập có thêm/sửa/xoá và sửa bảng; theo kiểu sheet hiện có, khổ iPhone 13
  - Done when: thêm máy, chọn cho bài, mở buổi sau còn chọn; xoá máy dọn lựa chọn

## 5. Tri thức

- [ ] 5.1 Cập nhật tri thức và quyết định
  - Scenarios: —
  - Files: knowledge/domain/bai-tap.md, knowledge/domain/goi-y-ta.md, knowledge/data/state-ho-so.md, knowledge/data/may-chu-rec.md, knowledge/decisions/0010-bang-khoi-luong-may-tap.md, knowledge/log.md
  - Test: npm run check:okf && openspec validate --all --strict
  - Depends: 3.2, 4.1
  - UI: —
  - Done when: ghi nấc tạ đơn 2,5 kg, bảng, loại bản ghi mới; `openspec archive` sau khi gộp và main xanh
