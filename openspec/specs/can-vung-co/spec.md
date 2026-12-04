# can-vung-co

## Purpose
Cân vùng cơ trong ngày tập (góc tập, set quy đổi, cảnh báo, vùng còn thiếu, biến thể) và kiểm tra giáo án tuần tìm vùng cơ bị bỏ quên. Ngưỡng là mặc định, chờ `kiem-chung-y-khoa` đối chiếu. Khái niệm: [Vùng cơ](/knowledge/domain/vung-co.md).

## Requirements

### Requirement: Góc tập là thuộc tính của bài
Form Sửa bài SHALL có chip góc cho đẩy ngực (Phẳng 0° · Dốc lên 15–30° · Dốc lên 45° · Dốc xuống), ép ngực tạ đơn (Phẳng · Dốc lên · Dốc xuống), ép cáp (Từ dưới lên · Ngang ngực · Từ trên xuống), chèo (Khuỷu sát thân → Xô · Khuỷu mở → Lưng giữa); chọn góc đổi vùng cơ và tên bài (tên thư viện cùng dụng cụ, không có thì ghép tên); góc 45° hiện lời nhắc vai trước gánh nhiều hơn; danh sách bài ghi góc dưới tên (BR-39.1).

#### Scenario: can-vung-co.goc.doi-ten
- **GIVEN** bài "Đẩy ngực máy Smith" góc Phẳng
- **WHEN** người dùng chọn Dốc xuống
- **THEN** vùng cơ thành Ngực dưới và tên thành "Đẩy ngực dốc xuống máy Smith"

### Requirement: Mỗi góc là một bài riêng
Mỗi góc SHALL là một bài riêng với mức tạ, lịch sử, gợi ý lên tạ riêng; không đổi góc giữa buổi (BR-39.2).

#### Scenario: can-vung-co.goc.lich-su-rieng
- **WHEN** người dùng thêm bài đẩy ngực dốc lên bên cạnh đẩy ngực phẳng
- **THEN** hai bài có lịch sử và gợi ý tạ độc lập

### Requirement: Set quy đổi
App SHALL tính set của vùng chính là 1 và vùng phụ của bài nhiều khớp là 0,5 (đẩy ngực → vai trước, tay sau; chèo/kéo xô → tay trước…); bài cô lập không có vùng phụ (BR-39.3).

#### Scenario: can-vung-co.set-quy-doi.day-nguc
- **WHEN** ngày có 3 set đẩy ngực phẳng
- **THEN** Ngực giữa được 3 set, Vai trước và Tay sau mỗi vùng 1,5 set

### Requirement: Thanh cân vùng cơ và xem trước
Ngày tập đang mở SHALL hiện thanh cân vùng cơ (nhóm cơ, từng vùng, set trực tiếp + set phụ, trần mỗi nhóm), và form thêm/sửa bài xem trước thay đổi ("Thêm bài này · ngày Ngực: Ngực dưới 0 → 3") (BR-39.4).

#### Scenario: can-vung-co.thanh.xem-truoc
- **WHEN** người dùng chọn bài ép ngực dốc xuống 3 set trong form thêm bài của ngày Ngực
- **THEN** form hiện "Ngực dưới 0 → 3"

### Requirement: Cảnh báo không chặn
App SHALL cảnh báo (không chặn; tối đa 2 mỗi ngày; ẩn được tới khi ngày đó đổi; số cảnh báo hiện trên đầu ngày) khi: nhóm cơ vượt trần đã đặt; dồn một vùng ≥ 3 bài hoặc ≥ 8 set trực tiếp trong khi vùng chính khác cùng nhóm trống; hai bài gần trùng cùng kiểu động tác, cùng vùng, cùng góc (BR-39.5).

#### Scenario: can-vung-co.canh-bao.don-vung
- **GIVEN** ngày Ngực có 3 bài đều vùng Ngực giữa, Ngực trên trống
- **WHEN** ngày mở ra
- **THEN** có cảnh báo dồn vùng và người dùng vẫn lưu được giáo án

### Requirement: Trần set do người dùng chọn
Trang Tài khoản → Cân vùng cơ SHALL cho chọn trần 11 · 14 (mặc định) · 16 · Tắt theo từng người tập; Tắt thì không còn cảnh báo vượt trần (vẫn có dồn vùng, gần trùng); lời cảnh báo ghi căn cứ (phân tích năm 2025 bản thảo, mốc ~11 set, dữ liệu mức cao còn ít) và có link tới trang cài đặt có mục Căn cứ (BR-39.11).

#### Scenario: can-vung-co.tran.tat
- **GIVEN** ngày có 18 set nhóm Ngực
- **WHEN** người dùng đặt trần "Tắt"
- **THEN** không còn cảnh báo vượt trần cho ngày đó

### Requirement: Sửa một chạm
Cảnh báo SHALL kèm nút sửa một chạm: đổi góc một bài sang vùng trống, bớt 1 set, chuyển bài sang ngày khác (giữ mức tạ, lịch sử) (BR-39.6).

#### Scenario: can-vung-co.sua.bot-set
- **WHEN** người dùng bấm "bớt 1 set" trên cảnh báo vượt trần
- **THEN** bài liên quan giảm 1 set và cảnh báo được tính lại

### Requirement: Áp dụng theo vai
Cân vùng cơ SHALL áp dụng khi HLV soạn giáo án cho học viên và góc đi theo giáo án sang máy HV; máy HV chỉ thấy thanh cân, không có cảnh báo hay nút sửa (BR-39.7).

#### Scenario: can-vung-co.vai.hv-chi-xem
- **GIVEN** máy vai HV
- **WHEN** học viên mở một ngày tập vượt trần
- **THEN** chỉ thanh cân hiện, không có cảnh báo hay nút sửa

### Requirement: Vùng còn thiếu
Ngày tập SHALL liệt kê vùng chính (danh sách vùng chính của app + Ngực dưới) của các nhóm cơ trong ngày chưa có set trực tiếp và set phụ < 3; vùng đã tập ở ngày khác ghi "có ở ngày X"; chạm mở Thêm bài tập đúng vùng, thư viện xếp bài cùng dụng cụ với ngày lên trước, ghi Cùng dụng cụ / Đã có (BR-39.8).

#### Scenario: can-vung-co.thieu.mo-them-bai
- **GIVEN** ngày Ngực không có bài Ngực trên
- **WHEN** người dùng chạm "Ngực trên" trong mục Còn thiếu
- **THEN** bảng Thêm bài tập mở ở vùng Ngực trên

### Requirement: Biến thể
Form Sửa bài SHALL gợi ý biến thể cùng động tác đổi một yếu tố — góc (cùng dụng cụ), dụng cụ (cùng góc), động tác (đẩy ↔ ép, cùng vùng), tay cầm; bài không thuộc họ có góc thì gợi ý bài cùng vùng, cùng kiểu bài; biến thể lấp vùng còn thiếu đứng đầu (Lấp chỗ thiếu), bài đã có ghi Đã có; mỗi biến thể có Thêm vào ngày hoặc Làm bài thay thế (BR-39.9, BR-39.10).

#### Scenario: can-vung-co.bien-the.lam-thay-the
- **WHEN** người dùng chọn một biến thể → Làm bài thay thế
- **THEN** biến thể vào ô của bài làm bài thay thế

### Requirement: Kiểm tra giáo án tuần
Đầu Lịch tập SHALL có thẻ "Kiểm tra giáo án tuần" theo từng người tập: set quy đổi mỗi tuần của từng vùng = Σ set bài chính (set phụ ×0,5) × số lần ngày đó được tập mỗi tuần (số buổi 4 tuần qua ÷ 4; ngày chưa tập lần nào trong 4 tuần tính 1); thu gọn ghi tóm tắt ("3 vùng bị bỏ quên · 2 vùng ít · 1 lệch · 3 vùng nhỏ"), mở ra xem chi tiết và số lần/tuần của từng ngày (BR-40.1).

#### Scenario: can-vung-co.tuan.tom-tat
- **GIVEN** giáo án không có bài vai sau và bắp chân
- **WHEN** Lịch tập hiện
- **THEN** thẻ thu gọn ghi số vùng bị bỏ quên gồm vai sau và bắp chân

### Requirement: Phát hiện vùng bị bỏ quên, ít, lệch
App SHALL xét các vùng hay bị quên (vai sau, lưng giữa, bắp chân, cơ dép, bụng chéo, đùi sau, tay sau đầu dài, ngực trên, đùi trong, đùi ngoài, cẳng tay): bị bỏ quên = 0 set trực tiếp và < 3 set phụ/tuần; ít = < 4 set quy đổi/tuần; lệch = vai sau < 50% vai trước, đùi sau < 60% đùi trước, lưng giữa < 50% xô, kéo (xô + lưng giữa + vai sau) < 70% đẩy (ngực + vai trước); vùng nhỏ (cơ dép, đùi trong, đùi ngoài, cẳng tay) gom một dòng; bắp chân trống thì không nhắc thêm cơ dép (BR-40.2).

#### Scenario: can-vung-co.tuan.lech-keo-day
- **GIVEN** mỗi tuần 12 set đẩy và 6 set kéo quy đổi
- **WHEN** app tính kiểm tra tuần
- **THEN** có mục lệch kéo/đẩy

### Requirement: Gợi ý bù vùng thiếu
Mỗi vùng bị phát hiện SHALL kèm ngày nên thêm (ưu tiên ngày đã tập nhóm đó, rồi ngày tập nhóm liên quan, rồi ngày ít set; bỏ ngày sẽ vượt trần), 2–3 bài thư viện (cô lập trước, cùng dụng cụ với ngày, không trùng bài đã có), số set đủ lên mức "ít"/tỉ lệ cặp (2–4 set); bấm bài thì thêm vào ngày đó (BR-40.3).

#### Scenario: can-vung-co.tuan.them-bai
- **WHEN** người dùng bấm bài gợi ý cho vùng vai sau
- **THEN** bài được thêm vào ngày được gợi ý với 2–4 set

### Requirement: Có trong giáo án nhưng chưa tập
App SHALL báo vùng có bài trong giáo án (bài có từ 2 tuần trở lên) mà 4 tuần qua 0 set, khi có ít nhất 4 buổi trong 4 tuần (BR-40.4).

#### Scenario: can-vung-co.tuan.chua-tap
- **GIVEN** bài bắp chân có trong giáo án 3 tuần, 5 buổi trong 4 tuần không có set bắp chân
- **WHEN** thẻ kiểm tra tuần mở ra
- **THEN** bắp chân được báo là có trong giáo án nhưng 4 tuần qua chưa tập

### Requirement: Bỏ qua vùng
App SHALL cho "Tôi không tập vùng này" và "Bỏ qua cân kéo/đẩy" theo từng người tập, không nhắc nữa, bật lại ở Tài khoản → Cân vùng cơ (BR-40.5).

#### Scenario: can-vung-co.tuan.bo-qua
- **WHEN** người dùng bấm "Tôi không tập vùng này" ở vùng cẳng tay
- **THEN** cẳng tay không còn trong thẻ kiểm tra tuần của người tập đó

### Requirement: Kiểm tra tuần theo vai
Máy HV SHALL chỉ xem thẻ kiểm tra tuần (không có nút thêm bài); HLV thêm được khi soạn cho học viên (BR-40.6).

#### Scenario: can-vung-co.tuan.hv-chi-xem
- **GIVEN** máy vai HV
- **WHEN** học viên mở thẻ kiểm tra tuần
- **THEN** không có nút thêm bài
