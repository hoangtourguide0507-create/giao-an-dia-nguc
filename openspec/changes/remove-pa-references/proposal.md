## Why

Cách duyệt theo phương án (PA) đã bỏ ([Quyết định 0007](/decisions/0007-bo-pa-trien-khai-truc-tiep.md)),
nhưng mã, test và bản thiết kế vẫn nhắc `PA-xx`. Chủ repo đã đồng ý dọn ("Dọn luôn", 04/12/2026).
Ánh xạ PA → BR / capability giữ ở [Lịch sử PA](/product/lich-su-pa.md).

## What Changes

- `index.html`: chú thích `PA-xx` đổi sang mô tả hành vi hoặc mã BR/capability. Không đổi chuỗi hiển thị,
  định danh, khoá lưu trữ hay logic. Tăng `CACHE` trong `sw.js`.
- `push-server/src` và `push-server/HUONG-DAN.md`: cùng quy tắc, không đổi hành vi (không cần triển khai lại).
- Test: đổi tên `tests/test_hub_pa33b.mjs` và `tests/app/pa40.spec.mjs` theo capability; sửa `tests/chay.sh`;
  tiêu đề/chú thích test bỏ `PA-xx`.
- `thiet-ke/pa22-mockup.html`, `thiet-ke/pa50-demo.html` đổi tên theo nội dung, sửa liên kết.
- Xoá mục "Nợ dọn" khỏi `knowledge/product/ton-dong.md`, thêm dòng `knowledge/log.md`.
- Giữ nguyên: `docs/` (lưu trữ), `lich-su-pa.md`, các quyết định 0003/0005/0006 (lịch sử).

Không đổi hành vi app, không đổi yêu cầu nào.

## Impact

Chỉ chú thích, tên file và tài liệu. Không có delta spec (thay đổi không chạm yêu cầu).
