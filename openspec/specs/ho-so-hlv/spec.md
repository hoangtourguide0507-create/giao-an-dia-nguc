# ho-so-hlv

## Purpose
Hồ sơ tự tập của HLV (id `sl:tu-tap`): chọn, đổi, đồng bộ giữa các máy HLV, tên đồng bộ, cài lại app. Khái niệm: [Hồ sơ HLV](/knowledge/domain/ho-so-hlv.md).

## Requirements

### Requirement: Chọn hồ sơ HLV
Nút Hồ sơ HLV trong Tài khoản SHALL liệt kê các hồ sơ trên máy (có dữ liệu hay trống, có thẻ hay không); HLV chọn một hồ sơ làm hồ sơ tự tập: hồ sơ đó mất thẻ học viên (thu hồi trên máy chủ, dữ liệu học viên đó trên máy chủ bị xoá, dữ liệu trên máy giữ) và được mở ngay; nếu hồ sơ HLV hiện tại hoặc hồ sơ được chọn có dữ liệu thì phải quét đúng mã QR HLV mới đổi được (mã khác khoá của máy thì không đổi); đang tập dở thì chưa đổi được (BR-24.20, BR-28.4, BR-28.9).

#### Scenario: ho-so-hlv.doi.can-ma
- **GIVEN** hồ sơ HLV hiện tại có buổi tập
- **WHEN** HLV chọn học viên "An" và quét mã QR HLV của máy khác
- **THEN** hồ sơ HLV không đổi

#### Scenario: ho-so-hlv.doi.dang-tap
- **GIVEN** hồ sơ HLV đang có buổi dở
- **WHEN** HLV chọn hồ sơ khác làm hồ sơ HLV
- **THEN** app không đổi và báo đang tập dở

### Requirement: Hồ sơ HLV cũ khi đổi
Khi đổi hồ sơ HLV, hồ sơ HLV cũ có dữ liệu SHALL thành học viên có thẻ QR mới và buổi tập của nó được đẩy lên học viên mới; hồ sơ HLV cũ trống bị xoá khỏi máy, không tạo thẻ (BR-28.4, BR-28.5).

#### Scenario: ho-so-hlv.doi.cu-trong
- **GIVEN** hồ sơ HLV "Tôi" trống
- **WHEN** HLV chọn "An" làm hồ sơ HLV
- **THEN** "Tôi" bị xoá khỏi máy và không có thẻ mới

#### Scenario: ho-so-hlv.doi.cu-co-du-lieu
- **GIVEN** hồ sơ HLV "Tôi" có 5 buổi
- **WHEN** HLV chọn "An" làm hồ sơ HLV bằng đúng mã QR HLV
- **THEN** "Tôi" thành học viên có thẻ mới và 5 buổi được gửi lên cho học viên đó

### Requirement: Id cố định sl:tu-tap
Máy HLV SHALL có tối đa một hồ sơ cục bộ id `sl:tu-tap` là hồ sơ HLV, cùng id với bản trên máy chủ; học viên không bao giờ có id này; đổi hồ sơ HLV thì hồ sơ được chọn nhận id `sl:tu-tap`, hồ sơ cũ có dữ liệu đổi sang id thường (BR-28.1, BR-28.9).

#### Scenario: ho-so-hlv.id.nhuong
- **WHEN** HLV đổi hồ sơ HLV từ "Tôi" (có dữ liệu) sang "An"
- **THEN** "An" mang id `sl:tu-tap` và "Tôi" mang id thường

### Requirement: Hồ sơ HLV đồng bộ giữa các máy HLV
Buổi tập và giáo án của hồ sơ HLV SHALL tự gửi lên và kéo về các máy HLV khác cùng mã HLV trong khoảng 20 giây; máy HLV trống đăng ký bằng QR HLV có ngay buổi tập và giáo án của hồ sơ này; hồ sơ HLV không có thẻ, không tạo học viên, không báo đẩy; hai máy đều có dữ liệu thì buổi gộp theo mã (cùng mã bản mới hơn thắng, khác mã giữ cả hai); giáo án của hồ sơ HLV từ máy khác khi hồ sơ không đang mở được giữ và áp dụng khi mở (BR-28.1, BR-28.2, BR-28.6).

#### Scenario: ho-so-hlv.dong-bo.may-thu-hai
- **GIVEN** máy HLV A có hồ sơ HLV với 4 buổi đã gửi
- **WHEN** máy B trống quét cùng QR HLV
- **THEN** máy B có hồ sơ HLV với 4 buổi và giáo án của A

#### Scenario: ho-so-hlv.dong-bo.offline
- **GIVEN** máy HLV A mất mạng
- **WHEN** HLV lưu buổi trên hồ sơ HLV
- **THEN** buổi lưu trên máy A và chờ gửi

#### Scenario: ho-so-hlv.dong-bo.resync
- **GIVEN** máy A có buổi chờ gửi
- **WHEN** A có mạng lại
- **THEN** buổi lên máy chủ và máy B nhận trong khoảng 20 giây khi đang mở

### Requirement: Máy HLV trống không đè giáo án
Máy HLV vừa nối (hồ sơ tập hoặc học viên còn trống, chưa đồng bộ lần nào) SHALL không bao giờ gửi giáo án trống lên máy chủ; giáo án trên máy chủ được giữ và về máy (BR-28.7).

#### Scenario: ho-so-hlv.trong.khong-de
- **GIVEN** máy chủ có giáo án 4 ngày cho hồ sơ HLV
- **WHEN** máy HLV trống đăng ký và chạy đồng bộ
- **THEN** máy chủ không nhận bản giáo án trống và máy nhận giáo án 4 ngày

### Requirement: Cài lại app
Máy HLV chưa có hồ sơ `sl:tu-tap` (vừa cài lại, quét QR HLV) SHALL không tạo thêm hồ sơ HLV: hồ sơ "Tôi" (hoặc `p1` còn trống chưa có thẻ) đổi id thành `sl:tu-tap` rồi nhận tên, buổi tập, giáo án từ máy chủ; chỉ khi không có hồ sơ phù hợp mới tạo hồ sơ mới id `sl:tu-tap`; máy chủ chưa có `sl:tu-tap` thì tạo (BR-28.10).

#### Scenario: ho-so-hlv.cai-lai.toi
- **GIVEN** máy mới chỉ có hồ sơ "Tôi" trống
- **WHEN** người dùng quét QR HLV
- **THEN** "Tôi" mang id `sl:tu-tap`, không có hồ sơ thứ hai

### Requirement: Tên hồ sơ HLV đồng bộ
Tên hồ sơ HLV SHALL đồng bộ qua bản ghi `ten@hlv`: máy chủ có tên thì máy lấy tên đó; HLV đổi tên thì cập nhật lên máy chủ và các máy HLV khác nhận (~20 giây); máy chủ chưa có tên thì giữ tên trên máy (tên mặc định "Tôi" không gửi); máy chủ cũ không nhận `ten@hlv` thì tên chỉ giữ trên máy (BR-28.11).

#### Scenario: ho-so-hlv.ten.doi
- **WHEN** HLV đổi tên hồ sơ HLV thành "Thầy Minh" trên máy A
- **THEN** máy B nhận tên "Thầy Minh" ở lượt đồng bộ kế tiếp

#### Scenario: ho-so-hlv.ten.mac-dinh
- **GIVEN** hồ sơ HLV tên "Tôi" chưa từng đồng bộ tên
- **WHEN** app đồng bộ
- **THEN** không có bản ghi `ten@hlv` được gửi

### Requirement: Máy HLV cũ
Khi mở app, máy HLV cũ SHALL đổi id hồ sơ HLV theo `sync.self` (hoặc "Tôi") thành `sl:tu-tap`, giữ dữ liệu và học viên, bỏ `sync.self` (BR-28.12).

#### Scenario: ho-so-hlv.cu.doi-id
- **GIVEN** máy HLV có `settings.sync.self = 'p3'`
- **WHEN** app mở
- **THEN** hồ sơ `p3` mang id `sl:tu-tap` với đủ dữ liệu và `sync.self` không còn
