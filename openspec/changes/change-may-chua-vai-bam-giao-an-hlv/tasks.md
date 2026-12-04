## 1. Logic khoá giáo án

- [x] 1.1 Đổi `planLocked` và màn chờ cho máy chưa vai
  - Scenarios: giao-an.vai.khong-vai-sua-duoc, giao-an.vai.hlv-van-sua, giao-an.mau.an-tren-khong-vai
  - Files: index.html (`planLocked`, `waitPlanHtml`), sw.js (CACHE gadn-v103)
  - Test: npm run check && bash tests/chay.sh
  - Depends: —
  - UI: màn "Chờ HLV gửi giáo án" có nút Quét mã QR trên máy chưa vai
  - Done when: `planLocked()` là `hubRole() !== 'hlv'`; chạm nút thêm ngày/giáo án mẫu/Kho bài trên máy chưa vai ra toast "Giáo án do HLV quản lý"; CACHE tăng
- [x] 1.2 Rà các chỗ hỏi `hubRole() === 'hv'` cho hành vi giáo án
  - Scenarios: giao-an.vai.hv-chi-muc-ta, giao-an.vai.khong-vai-giao-an-cu-chi-doc
  - Files: index.html
  - Test: grep -n "hubRole() === 'hv'" index.html; bash tests/chay.sh
  - Depends: 1.1
  - UI: —
  - Done when: mỗi chỗ còn lại được ghi lý do (không liên quan giáo án) hoặc đổi sang `planLocked()`

## 2. Màn chào mừng

- [x] 2.1 `onboarding()` máy chưa vai chỉ còn quét QR
  - Scenarios: khoi-dau.chao-mung.lan-dau, khoi-dau.chao-mung.hlv
  - Files: index.html (`onboarding`), sw.js
  - Test: npm run check && bash tests/chay.sh
  - Depends: 1.1
  - UI: lời chào mừng và một nút Quét mã QR HLV hoặc thẻ học viên
  - Done when: máy chưa vai không còn nút onb-new/onb-sample/home-plan; máy HLV giữ ba nút

## 3. Test

- [x] 3.1 Test logic thuần cho `planLocked`
  - Scenarios: giao-an.vai.khong-vai-sua-duoc, giao-an.vai.hlv-van-sua
  - Files: tests/test_vai_khoa_giao_an.mjs (mới), tests/chay.sh
  - Test: bash tests/chay.sh
  - Depends: 1.1
  - UI: —
  - Done when: test đủ ba vai (rỗng/hv bị khoá, hlv không), tên test chứa mã scenario
- [x] 3.2 Playwright (local/remote, không chạy trên cloud): chuyển test soạn giáo án sang máy HLV, thêm test máy chưa vai
  - Scenarios: giao-an.vai.khong-vai-sua-duoc, giao-an.vai.khong-vai-giao-an-cu-chi-doc, giao-an.vai.khong-vai-nhan-giao-an-hlv, khoi-dau.chao-mung.lan-dau, khoi-dau.chao-mung.hlv
  - Files: tests/helpers/fixtures.mjs, tests/app/onboarding.spec.mjs, tests/app/plan.spec.mjs, tests/app/huong-du-lieu.spec.mjs, tests/app/vai.spec.mjs
  - Test: npx playwright test onboarding plan huong-du-lieu vai
  - Depends: 1.1, 2.1
  - UI: —
  - Done when: các file trên xanh; thêm test "mở dữ liệu bản cũ" (máy chưa vai có sẵn ngày tập mở được, chỉ đọc); báo cáo ghi rõ nếu chưa chạy Playwright

## 4. Tri thức và spec

- [x] 4.1 Cập nhật knowledge và lưu trữ
  - Scenarios: —
  - Files: knowledge/domain/vai-may.md (bảng "Sửa giáo án": chưa có vai = không), knowledge/log.md, knowledge/decisions/0008-may-chua-vai-bam-giao-an-hlv.md
  - Test: npm run check:okf && openspec validate --all --strict
  - Depends: 1.1, 2.1
  - UI: —
  - Done when: vai-may.md, log.md và quyết định mới khớp hành vi; `openspec archive change-may-chua-vai-bam-giao-an-hlv` sau khi gộp và main xanh
