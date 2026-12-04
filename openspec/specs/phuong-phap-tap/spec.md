# phuong-phap-tap Specification

## Purpose
Phương pháp tập của bài (máy cụ thể hoặc tạ tay), máy tập và bảng khối lượng của học viên, và cách gợi ý tạ bám bảng. Khái niệm: [Bài tập](/knowledge/domain/bai-tap.md), [Gợi ý mức tạ](/knowledge/domain/goi-y-ta.md).

## Requirements

### Requirement: Phương pháp tập của bài
Mỗi bài mới SHALL có một phương pháp tập do HLV chọn: `may` (một loại máy cụ thể, có tên loại máy như "Máy đạp chân"), `ta-tay` hoặc `khac` (tạ đòn, không tạ, dây kháng lực…); phương pháp mặc định đoán từ tên và dụng cụ của bài; bài cũ chưa có phương pháp SHALL chạy như hiện nay; máy HV chỉ xem (BR-02.3).

#### Scenario: phuong-phap-tap.bai.mac-dinh-tu-ten
- **WHEN** HLV thêm bài "Đẩy ngực tạ đơn (Dumbbell press)"
- **THEN** phương pháp mặc định là tạ tay và nấc bảng là 2,5 kg

#### Scenario: phuong-phap-tap.bai.cu-khong-doi
- **GIVEN** bài cũ chưa có phương pháp, nấc 2 kg, mức 20 kg
- **WHEN** app gợi ý mức tạ buổi sau
- **THEN** gợi ý giống trước khi có tính năng này

#### Scenario: phuong-phap-tap.bai.hv-chi-xem
- **GIVEN** máy vai HV có giáo án HLV gửi
- **WHEN** học viên mở bài
- **THEN** thấy phương pháp và không có ô đổi phương pháp

### Requirement: Máy tập của học viên
Học viên SHALL thêm, sửa, xoá máy tập của mình (tên, kiểu máy hoặc tạ tay, bảng khối lượng) và chọn một máy cho từng bài có phương pháp máy hoặc tạ tay; lựa chọn SHALL được nhớ cho các buổi sau và không bị giáo án HLV gửi lại ghi đè; xoá máy đang được chọn thì bài về trạng thái chưa chọn máy (BR-02.3).

#### Scenario: phuong-phap-tap.may.chon-nho
- **GIVEN** học viên có máy "Leg press phòng A" và chọn cho bài Đạp đùi
- **WHEN** mở lại bài ở buổi sau
- **THEN** bài đã chọn sẵn máy đó

#### Scenario: phuong-phap-tap.may.giao-an-moi-khong-ghi-de
- **GIVEN** học viên đã chọn máy cho bài
- **WHEN** HLV gửi giáo án mới có cùng bài
- **THEN** lựa chọn máy của học viên vẫn còn

#### Scenario: phuong-phap-tap.may.xoa-may-dang-chon
- **GIVEN** bài đang chọn máy A
- **WHEN** học viên xoá máy A
- **THEN** bài về trạng thái chưa chọn máy và gợi ý theo nấc nhỏ

### Requirement: Bảng khối lượng của máy
Mỗi máy SHALL là bảng cố định (danh sách mức kg, sắp tăng dần, không trùng) hoặc tự do (không bảng, dùng nấc nhỏ của bài); tạ tay SHALL mặc định bảng 2,5 · 5 · 7,5 · 10 · 12,5 · 15 … kg mỗi tay đến 50 kg và học viên sửa được; bảng không hợp lệ (rỗng, mức âm hoặc bằng 0) bị từ chối (BR-44.1).

#### Scenario: phuong-phap-tap.bang.ta-tay-mac-dinh
- **WHEN** học viên thêm máy kiểu tạ tay không sửa bảng
- **THEN** bảng là 2,5 · 5 · 7,5 · 10 · 12,5 · 15 … 50 kg

#### Scenario: phuong-phap-tap.bang.tu-do
- **GIVEN** máy đạp chân đặt kiểu tự do
- **WHEN** app gợi ý mức tạ mới
- **THEN** gợi ý theo nấc nhỏ của bài như bài chưa chọn máy

#### Scenario: phuong-phap-tap.bang.khong-hop-le
- **WHEN** học viên lưu bảng có mức 0 hoặc trùng nhau
- **THEN** bảng không được lưu và app báo lỗi

### Requirement: Gợi ý bám bảng khối lượng
Với máy có bảng cố định, tăng/giảm tạ SHALL đi đúng một mức trong bảng, gợi ý mức tạ và set khởi động SHALL làm tròn về mức gần nhất có trong bảng (set khởi động nhẹ hơn mức nhỏ nhất ghi "Nhẹ nhất"); mức tạ người dùng gõ tay SHALL giữ nguyên, kể cả khi không có trong bảng, và các gợi ý sau đó tính từ số đã gõ rồi làm tròn về bảng (BR-44.2, BR-50).

#### Scenario: phuong-phap-tap.goi-y.tang-mot-muc
- **GIVEN** máy stack bảng 10 · 15 · 20 · 25, bài đang 20 kg và đủ điều kiện tăng
- **WHEN** app tính mức mới
- **THEN** gợi ý 25 kg

#### Scenario: phuong-phap-tap.goi-y.khoi-dong-theo-bang
- **GIVEN** máy bảng 10 · 15 · 20 · 25 · 30 · 35 · 40, mức làm việc 40 kg
- **WHEN** app tính set khởi động
- **THEN** các set khởi động chỉ là mức trong bảng (ví dụ 20, 30), không có số lẻ

#### Scenario: phuong-phap-tap.goi-y.nhap-tay-giu-nguyen
- **GIVEN** máy bảng 10 · 15 · 20 và học viên gõ 17 kg cho set
- **WHEN** set được lưu
- **THEN** set ghi đúng 17 kg, gợi ý buổi sau tính từ 17 kg rồi làm tròn về mức trong bảng

#### Scenario: phuong-phap-tap.goi-y.tay-tu-do-nap-nho
- **GIVEN** bài chọn tạ tay bảng mặc định 2,5 kg, đang 10 kg đủ điều kiện tăng
- **WHEN** app tính mức mới
- **THEN** gợi ý 12,5 kg (một mức bảng)

### Requirement: Máy tập tự đồng bộ
Máy tập và lựa chọn máy của học viên SHALL tự gửi lên máy chủ (bản ghi `may@hv` mỗi máy một bản và `may-chon@hv` một bản chung), HLV chỉ đọc; mất mạng hoặc máy chủ lỗi không chặn buổi tập và bản chưa gửi giữ lại gửi sau; học viên dùng máy mới SHALL lấy lại đủ máy và lựa chọn; máy chủ từ chối bản ghi sai phía (HLV gửi `may@hv`) (BR-37).

#### Scenario: phuong-phap-tap.dong-bo.offline
- **GIVEN** học viên thêm máy khi mất mạng
- **WHEN** vẫn tập bình thường và có mạng lại
- **THEN** máy tập gửi lên máy chủ ở lượt đồng bộ kế tiếp

#### Scenario: phuong-phap-tap.dong-bo.resync-may-moi
- **GIVEN** học viên đã đồng bộ 2 máy tập và 3 lựa chọn
- **WHEN** nối máy mới bằng thẻ học viên
- **THEN** máy mới nhận lại 2 máy và 3 lựa chọn

#### Scenario: phuong-phap-tap.dong-bo.hlv-chi-doc
- **GIVEN** HLV đang xem học viên có máy tập
- **WHEN** mở bài của học viên
- **THEN** thấy tên máy học viên chọn và không có ô sửa

#### Scenario: phuong-phap-tap.dong-bo.sai-phia
- **WHEN** khoá HLV gửi bản ghi `may@hv`
- **THEN** máy chủ trả 403 như các loại `@hv` khác

#### Scenario: phuong-phap-tap.dong-bo.may-chua-vai
- **GIVEN** máy chưa có vai (không có kênh đồng bộ)
- **WHEN** người dùng mở bài đã nhận giáo án
- **THEN** máy tập chỉ lưu trên máy và không gửi đi đâu
