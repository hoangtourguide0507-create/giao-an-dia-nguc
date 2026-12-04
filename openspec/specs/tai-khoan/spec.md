# tai-khoan

## Purpose
Trang Tài khoản: thẻ hồ sơ, đăng nhập bằng QR/mã, thẻ QR học viên, cài đặt tập luyện, xoá dữ liệu. Khái niệm: [Vai của máy](/knowledge/domain/vai-may.md), [Mã QR](/knowledge/domain/ma-qr.md).

## Requirements

### Requirement: Cấu trúc trang Tài khoản
Trang Tài khoản SHALL có thẻ hồ sơ (tên, số buổi đã tập, số tuần liên tục, tấn tạ 4 tuần), rồi theo vai: chưa có vai → khối Đăng nhập; HLV → thẻ máy chủ đồng bộ và mục Học viên với thẻ QR từng người; HV → trạng thái nối với HLV; rồi danh mục nhóm; bấm một dòng mở trang con, nút ‹ quay lại danh mục; đổi tab rồi quay lại luôn về danh mục (BR-11.0).

#### Scenario: tai-khoan.trang.quay-ve-danh-muc
- **GIVEN** đang ở trang con Thông báo
- **WHEN** người dùng sang Trang chủ rồi quay lại Tài khoản
- **THEN** trang hiện danh mục, không phải trang con

### Requirement: Danh mục Tài khoản
Danh mục Tài khoản SHALL gồm Đồng bộ & dữ liệu (Thư viện hình); Tập luyện (Nhịp nghỉ & nhịp rep, Lưu ý form, Chỉ số cơ thể, Cân vùng cơ, Thông báo); Giao diện (Giao diện & hiệu ứng, Cài lên màn hình); Khác (Xoá dữ liệu); không có thẻ "Vai trên máy này" hay dòng "Đồng bộ với HLV"; nút trong banner cũ "Đồng bộ với HLV" là "Quét mã QR" (BR-11.0, BR-26.3, BR-26.4).

#### Scenario: tai-khoan.danh-muc.khong-vai-tren-may
- **WHEN** Tài khoản hiện danh mục
- **THEN** không có thẻ "Vai trên máy này" và không có dòng "Đồng bộ với HLV"

### Requirement: Nhịp tập
App SHALL cho chọn thời gian mỗi rep Nhanh 2 s / Chuẩn 3 s (mặc định) / Chậm 4 s và nhịp nghỉ Nhanh / Chuẩn / Nặng; cả hai ảnh hưởng thời gian dự kiến (BR-11.3).

#### Scenario: tai-khoan.nhip.doi-du-kien
- **WHEN** người dùng đổi nhịp rep từ Chuẩn sang Chậm
- **THEN** thời gian dự kiến của mọi ngày tập tăng

### Requirement: Lưu ý form
App SHALL cho chọn lưu ý form theo từng hồ sơ: Đầy đủ (thẻ 3 điểm form đầu bài, thu gọn sau set đầu, mở lại được) · Gọn (1 dòng, bấm mở hướng dẫn) · Tắt (BR-11.4).

#### Scenario: tai-khoan.form.thu-gon
- **GIVEN** lưu ý form Đầy đủ
- **WHEN** người dùng xong set đầu của bài
- **THEN** thẻ lưu ý form thu gọn và mở lại được

### Requirement: Xoá toàn bộ dữ liệu
"Xoá toàn bộ dữ liệu" SHALL (sau xác nhận) xoá mọi hồ sơ, giáo án, lịch sử, số đo, ảnh, video của tôi; giữ cài đặt dùng chung (giao diện, âm thanh…) và thư viện hình offline đã tải (thẻ "Đã tải N hình" vẫn đúng); về màn chào mừng; xoá hồ sơ / ngày tập / bài cũng xoá video riêng của chúng (BR-11.7).

#### Scenario: tai-khoan.xoa.giu-thu-vien
- **GIVEN** đã tải thư viện hình 1.746 hình
- **WHEN** người dùng xoá toàn bộ dữ liệu và xác nhận
- **THEN** app về màn chào mừng và thẻ thư viện vẫn ghi "Đã tải 1.746 hình"

### Requirement: Đăng nhập bằng QR hoặc mã
Máy chưa có vai SHALL có khối Đăng nhập ở đầu Tài khoản với Quét mã QR (camera, chọn ảnh, dán từ bộ nhớ tạm; nhận `GAH1` hoặc `GAV1`) và Hoặc dán mã (ô chữ nhận `GAH1.…` hoặc `GAV1.…`); mã sai báo "Không tìm thấy mã liên kết" hoặc "Mã HLV không đúng" và không lưu gì; máy đã có vai không thấy khối này; không có nút đăng xuất (BR-26.5, BR-26.6).

#### Scenario: tai-khoan.dang-nhap.ma-sai
- **WHEN** người dùng dán "GAH1.sai" và máy chủ không nhận
- **THEN** app báo "Mã HLV không đúng" và `settings.sync` không đổi

#### Scenario: tai-khoan.dang-nhap.co-vai
- **GIVEN** máy đã nối bằng thẻ học viên
- **WHEN** Tài khoản hiện
- **THEN** không có khối Đăng nhập

### Requirement: Mã kiểu cũ bị từ chối
App SHALL nhận diện mã kiểu cũ (`SOTA1/SOTA2/SOTA2z`, `GAP2`, `GAS1/GAS2`, `GAQ1`, `GAL1`, JSON `gadn-sync`) và báo "Mã này là kiểu gửi cũ, không còn dùng. Quét mã QR HLV hoặc thẻ học viên, hoặc dán mã, trong Tài khoản → Đăng nhập." mà không nhập gì (BR-20.2; nguồn gốc BR-13.2 đã bỏ).

#### Scenario: tai-khoan.ma-cu.tu-choi
- **WHEN** người dùng dán một mã bắt đầu `SOTA2`
- **THEN** app báo mã kiểu cũ không còn dùng và giáo án không đổi

### Requirement: Thẻ QR học viên
Máy HLV SHALL có mục Học viên trong Tài khoản liệt kê mọi học viên trên máy; chạm một học viên mở sheet "Thẻ QR của học viên" có ảnh QR của mã `GAV1` và mã chữ; học viên chưa có thẻ thì chạm để tạo thẻ mới trên máy chủ (BR-26.1).

#### Scenario: tai-khoan.the-qr.mo
- **GIVEN** máy HLV có học viên "An" đã có thẻ
- **WHEN** HLV chạm "An" trong mục Học viên
- **THEN** sheet hiện ảnh QR và mã chữ bắt đầu `GAV1.`

### Requirement: Chia sẻ thẻ QR
Sheet thẻ SHALL có Chia sẻ ảnh QR (PNG qua bảng chia sẻ), Chia sẻ mã (chữ `GAV1`) và Sao chép mã; máy không chia sẻ được file thì tải ảnh về; không chia sẻ được chữ thì chép mã vào bộ nhớ tạm (BR-26.2).

#### Scenario: tai-khoan.the-qr.khong-share
- **GIVEN** trình duyệt không có Web Share
- **WHEN** HLV bấm Chia sẻ mã
- **THEN** mã được chép vào bộ nhớ tạm
