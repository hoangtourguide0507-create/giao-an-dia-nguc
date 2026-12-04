## MODIFIED Requirements

### Requirement: Thêm bài
App SHALL cho thêm bài theo vùng cơ từ thư viện có hình; hoặc ghép tên (động tác + biến thể + dụng cụ) với kiểu bài, nấc tạ theo dụng cụ (tạ đơn 2,5 kg cho bài mới, bài cũ giữ nấc đã lưu; cáp/máy/tạ đòn 2,5 kg, không tạ 1 kg) và ô bài tự điền; hoặc gõ tên (gợi ý từ thư viện, tự đoán vùng cơ) (BR-02.4).

#### Scenario: giao-an.them-bai.ghep-ten
- **WHEN** người dùng ghép "Đẩy ngực" + "dốc lên" + "tạ đơn"
- **THEN** bài mới có kiểu bài lớn thân trên, nấc 2,5 kg và vùng Ngực trên

### Requirement: Bỏ ô nấc tạ
Form Thêm/Sửa bài SHALL không có ô "Nấc tạ của máy"; nấc tự theo dụng cụ (tạ đơn 2,5 kg/tay cho bài mới, tạ đòn/máy/cáp 2,5 kg, cô lập 1 kg); bài cũ giữ nấc đã lưu (BR-44.1).

#### Scenario: giao-an.nac.theo-dung-cu
- **WHEN** người dùng thêm bài cáp mới
- **THEN** bài có nấc 2,5 kg và form không có ô nấc tạ
