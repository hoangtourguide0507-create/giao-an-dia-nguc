## ADDED Requirements

### Requirement: Nhóm cơ chính và phụ của bài
Mỗi bài SHALL có đúng một nhóm cơ chính (nhóm lớn trong danh sách 13 nhóm, trường `muscle`) và 0–3 nhóm cơ phụ (`sec`, khác nhóm chính); máy HLV chọn được nhóm phụ trong form Thêm/Sửa bài, thẻ bài hiện "Chính … · Phụ …"; bài chưa lưu `sec` SHALL hiện nhóm phụ suy ra từ vùng cơ; set quy đổi và thanh cân vùng cơ không đổi (BR-02.3, BR-39).

#### Scenario: giao-an.nhom-co.tu-dien-thu-vien
- **WHEN** HLV thêm bài "Đẩy ngực tạ đòn (Bench press)" từ thư viện
- **THEN** nhóm chính là Ngực và nhóm phụ tự điền Vai, Tay sau

#### Scenario: giao-an.nhom-co.hlv-sua-phu
- **GIVEN** máy HLV đang mở form sửa bài
- **WHEN** HLV bỏ Vai và thêm Bụng vào nhóm phụ rồi lưu
- **THEN** bài lưu `sec` gồm Tay sau và Bụng, thẻ bài ghi "Chính: Ngực · Phụ: Tay sau, Bụng"

#### Scenario: giao-an.nhom-co.bai-cu-suy-ra
- **GIVEN** bài cũ chưa có `sec`, vùng Ngực giữa
- **WHEN** Lịch tập hiện
- **THEN** thẻ bài ghi nhóm phụ suy ra từ vùng, dữ liệu bài không bị ghi lại

#### Scenario: giao-an.nhom-co.hv-chi-doc
- **GIVEN** máy vai HV có giáo án HLV gửi kèm `sec`
- **WHEN** học viên mở một bài
- **THEN** thấy nhóm chính và phụ, không có ô sửa nhóm cơ

#### Scenario: giao-an.nhom-co.dong-bo.offline
- **GIVEN** HLV sửa nhóm phụ khi máy offline
- **WHEN** máy có mạng lại
- **THEN** giáo án gửi sang học viên kèm `sec` mới (`.resync` theo spec `sync`); app học viên cũ bỏ qua trường `sec`

#### Scenario: giao-an.nhom-co.mo-du-lieu-cu
- **GIVEN** dữ liệu bản cũ chưa có trường `sec`
- **WHEN** app mở
- **THEN** mọi ngày và bài mở bình thường, set quy đổi không đổi
