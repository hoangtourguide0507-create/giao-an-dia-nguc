# huong-dan

## Purpose
Bảng hướng dẫn bài tập, hình minh hoạ (Free Exercise DB), video của tôi, thư viện hình offline. Khái niệm: [Thư viện hình](/knowledge/data/thu-vien-hinh.md).

## Requirements

### Requirement: Bảng hướng dẫn
Bảng hướng dẫn SHALL có vùng cơ, hình minh hoạ 2 tư thế (tự tìm theo tên bài trong thư viện ~870 bài), lực (đẩy/kéo/giữ) và dụng cụ, hình người trước/sau tô nhóm cơ chính/phụ, điểm form (lời nhắc riêng của người dùng lên đầu + lời nhắc theo kiểu động tác), link tìm video YouTube, video của tôi (quay/chọn ≤ 120 MB, lưu trên máy, xoá được), link video riêng (chỉ mở khi bắt đầu bằng http(s)://) và cảnh báo an toàn (BR-16.1).

#### Scenario: huong-dan.bang.video-qua-lon
- **WHEN** người dùng chọn video 150 MB làm video của tôi
- **THEN** app từ chối và báo giới hạn 120 MB

### Requirement: Đổi hình minh hoạ
App SHALL cho đổi hình minh hoạ: gợi ý theo tên, tìm bằng tiếng Anh, chọn, hoặc không dùng hình (BR-16.2).

#### Scenario: huong-dan.hinh.khong-dung
- **WHEN** người dùng chọn "không dùng hình"
- **THEN** bài không còn hình minh hoạ ở màn tập

### Requirement: Hình đã xem dùng offline
Hình minh hoạ đã xem SHALL được lưu vào IndexedDB để dùng offline (BR-16.3).

#### Scenario: huong-dan.hinh.offline
- **GIVEN** người dùng đã xem hướng dẫn bài A khi có mạng
- **WHEN** mở lại hướng dẫn bài A khi mất mạng
- **THEN** hình minh hoạ vẫn hiện

### Requirement: Thư viện hình offline
Máy HLV và máy không vai SHALL tải được thư viện hình một lần (2 gói ~20 MB, 873 bài × 2 tư thế) với tiến độ MB/số hình, ghi nhớ đã tải, tải lại được; lỗi mạng hoặc tải được một phần thì báo rõ; máy HV không có nút tải/xoá, chỉ một dòng trạng thái "Đã đồng bộ · N hình" hoặc "Chưa đồng bộ" trong Tài khoản (BR-16.4, BR-27.7).

#### Scenario: huong-dan.thu-vien.loi-mang
- **GIVEN** mạng mất giữa chừng khi tải gói 2
- **WHEN** quá trình tải dừng
- **THEN** app báo đã tải được một phần và cho tải lại

#### Scenario: huong-dan.thu-vien.hv
- **GIVEN** máy vai HV
- **WHEN** học viên mở Tài khoản
- **THEN** chỉ có dòng trạng thái thư viện hình, không có nút tải
