# Design

## Context

Quyền sửa giáo án đi qua một điều kiện: `planLocked()` (khối "vai" trong `index.html`, gần `PLAN_ACTS` / `waitPlanHtml`) hiện là `hubRole() === 'hv'`. Mọi chỗ cần khoá (`render` thêm lớp `plan-locked`, `onboarding`, Lịch tập, bảng sửa bài, Kho bài, giáo án mẫu, cân vùng cơ, bộ xử lý nhấn chặn `PLAN_ACTS`) đều hỏi hàm này. `hubRole()` trả `hlv` / `hv` / rỗng.

## Goals / Non-Goals

**Goals:** máy chưa vai bị khoá giáo án như HV; vẫn còn đường nối thẻ; dữ liệu cũ mở được; HLV không đổi.

**Non-Goals:** đổi push-server, định dạng dữ liệu, hồ sơ tự tập HLV, quyền ghi buổi/số đo/ảnh.

## Decisions

1. **Đổi `planLocked` thành `hubRole() !== 'hlv'`** thay vì thêm hàm thứ hai: một nguồn sự thật, mọi chỗ khoá sẵn có tự áp dụng. Phương án thay thế (thêm cờ riêng cho máy chưa vai) bị bỏ vì nhân đôi điều kiện.
2. **`waitPlanHtml` thêm nút Quét QR chỉ khi máy chưa vai** (`data-act="qr-scan"`, có sẵn). Máy HV đã nối thẻ không cần nút. Nút này không nằm trong `PLAN_ACTS` nên không bị chặn.
3. **`onboarding()`**: `planLocked()` trả `waitPlanHtml()` như nay; máy chưa vai nhận thêm lời chào mừng và nút quét; bốn nút tạo giáo án chỉ còn trên máy HLV (nhánh hiện có không đổi).
4. **Hồ sơ HLV tự tập (`sl:tu-tap`) và hồ sơ học viên trên máy HLV** vẫn sửa được vì `hubRole()` là `hlv` cả máy, không phụ thuộc hồ sơ đang xem.
5. **Dữ liệu cũ**: không chuyển đổi, không cờ mig. Giáo án có sẵn trên máy chưa vai không bị xoá; chỉ đọc cộng Mức tạ đang tập. Khi quét thẻ HV, `hubApplyPlan` áp dụng như cũ.
6. **Cache**: `sw.js` `CACHE` gadn-v102 → gadn-v103.
7. **Không đổi `push-server/`**, không cần triển khai Worker.

## Risks / Trade-offs

- Người đang tự tập trên máy chưa vai bị mất khả năng sửa giáo án; chỉ có cách nhờ HLV. Đây là chủ ý của chủ repo.
- Máy mới cài, không mạng, không có HLV: chỉ thấy màn chờ. Chấp nhận (quét thẻ cần mạng một lần).
- Nhiều test Playwright dùng máy chưa vai để soạn giáo án: phải đổi fixture sang máy HLV (`settings.sync.hk`), nếu không sẽ đỏ. Test chỉ chạy local, không chạy trên cloud.
- Có thể còn chỗ gọi `hubRole() === 'hv'` thay vì `planLocked()` cho hành vi giáo án; task 1.2 rà `grep` các chỗ đó.
