## MODIFIED Requirements

### Requirement: Màn chào mừng
App SHALL hiện màn chào mừng khi hồ sơ chưa có ngày tập: máy chưa có vai chỉ có lựa chọn Quét mã QR (mã HLV `GAH1` hoặc thẻ học viên `GAV1`) kèm lời "Giáo án do HLV soạn và gửi"; máy HLV có thêm Tạo ngày tập đầu tiên, Dùng giáo án mẫu, Giáo án tại nhà; máy HV thấy "Chờ HLV gửi giáo án". Trang chủ khi đó hiện màn khởi đầu cùng các việc cần làm (BR-01.1, BR-06.9, BR-35.3).

#### Scenario: khoi-dau.chao-mung.lan-dau
- **GIVEN** máy chưa có dữ liệu và chưa có vai
- **WHEN** người dùng mở app
- **THEN** Trang chủ hiện màn chào mừng chỉ có nút Quét mã QR, không có nút tạo ngày tập hay giáo án mẫu

#### Scenario: khoi-dau.chao-mung.hlv
- **GIVEN** máy vai HLV có hồ sơ chưa có ngày tập
- **WHEN** Trang chủ hiện
- **THEN** màn chào mừng có Tạo ngày tập đầu tiên, Dùng giáo án mẫu 4 ngày và Giáo án tại nhà
