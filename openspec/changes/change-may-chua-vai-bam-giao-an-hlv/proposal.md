# Proposal

## Why

Chương trình tập của học viên phải do HLV soạn. Hiện máy **chưa có vai** vẫn tự thêm ngày, bài, giáo án mẫu và tự sửa giáo án (`giao-an.vai.khong-vai-sua-duoc`), nên học viên cài app mà chưa nối thẻ `GAV1` có thể tự lập chương trình riêng, lệch khỏi giáo án HLV đưa. Khái niệm: [Vai của máy](/knowledge/domain/vai-may.md), [Giáo án](/knowledge/domain/giao-an.md), [Hướng dữ liệu](/knowledge/domain/huong-du-lieu.md).

Chủ repo muốn bỏ ngoại lệ đó: máy chưa có vai cũng như máy HV, cần giáo án từ HLV và chỉ bám theo giáo án HLV đưa.

## What Changes

- Máy chưa có vai bị **khoá giáo án** như máy HV: không thêm/sửa/xoá/đổi thứ tự ngày và bài, không dùng giáo án mẫu, không mở Kho bài, không chép giáo án; chạm "Sửa" chỉ còn Mức tạ đang tập; vẫn Đổi bài khi tập (chính ↔ thay thế). Toast "Giáo án do HLV quản lý".
- Máy chưa có vai chưa có ngày tập thì thấy "Chờ HLV gửi giáo án" kèm nút **Quét mã QR HLV hoặc thẻ học viên** (máy chưa vai phải còn đường để nối thẻ).
- Màn chào mừng của máy chưa vai chỉ còn nút quét QR; bỏ "Tạo ngày tập đầu tiên", "Dùng giáo án mẫu 4 ngày", "Giáo án tại nhà".
- Máy HLV không đổi: vẫn soạn cho mọi hồ sơ, kể cả hồ sơ tự tập `sl:tu-tap`. Quét QR HLV `GAH1` trên máy chưa vai biến máy thành máy HLV và mở khoá.
- Kỹ thuật: `planLocked()` từ `hubRole() === 'hv'` thành `hubRole() !== 'hlv'`.
- Cơ chế: giữ nguyên `PLAN_ACTS` và chặn trong bộ xử lý nhấn; chỉ đổi điều kiện khoá.

## Capabilities

### New Capabilities
—

### Modified Capabilities
- `giao-an`: requirement "Học viên không sửa giáo án" đổi tên và phạm vi thành "Chỉ máy HLV sửa giáo án" (máy chưa vai bị khoá như HV, đảo nghĩa scenario `giao-an.vai.khong-vai-sua-duoc` (nay là bị khoá)); "Giáo án mẫu cho mọi hồ sơ" ẩn dòng giáo án mẫu trên cả máy chưa vai.
- `khoi-dau`: "Màn chào mừng" của máy chưa vai chỉ còn quét QR.

## Impact

- **Vai bị ảnh hưởng**: máy chưa có vai (đổi hành vi); HV (không đổi, đã khoá); HLV (không đổi).
- **Offline / máy chủ**: không đổi push-server, không đổi định dạng dữ liệu hay đồng bộ. Máy chưa vai không có kênh đồng bộ nên phải quét thẻ lần đầu (cần mạng một lần để nối); sau đó giáo án về máy theo cơ chế `plan@hlv` hiện có.
- **Dữ liệu cũ**: không chuyển đổi, không cờ mig. Máy chưa vai đã có ngày tập giữ nguyên giáo án và lịch sử, nhưng chỉ đọc và chỉ sửa được Mức tạ đang tập. Nếu quét thẻ HV sau đó, giáo án HLV gửi áp dụng theo cơ chế hiện có.
- **Cache**: tăng `CACHE` trong `sw.js` (gadn-v102 → gadn-v103).
- **Test**: Playwright dựng máy chưa vai để thử soạn giáo án phải đổi sang máy HLV; `tests/app/onboarding.spec.mjs`, `plan.spec.mjs`, `huong-du-lieu.spec.mjs`, `vai.spec.mjs` và fixture cần rà.

## Ngoài phạm vi

- Không đổi quyền ghi buổi tập, số đo, ảnh body của máy chưa vai (vẫn ghi được).
- Không xoá giáo án đã có trên máy chưa vai, không ép nối thẻ.
- Không đổi hồ sơ tự tập của HLV, không đổi Phòng HLV, push-server hay thẻ QR.
- Không thêm vai mới và không bỏ vai "chưa có vai" (máy mới cài vẫn khởi đầu ở vai này).
