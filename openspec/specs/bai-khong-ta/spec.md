# bai-khong-ta

## Purpose
Bài không dùng tạ, ôm/đeo thêm tạ, máy trợ lực, bài tính giây; giáo án tại nhà với nấc bài dễ → khó; nhãn "Không tạ". Khái niệm: [Kiểu tải của bài](/knowledge/domain/kieu-tai.md).

## Requirements

### Requirement: Giáo án tại nhà không dụng cụ
App SHALL có mẫu "Tại nhà · không dụng cụ" gồm 3 buổi toàn thân A/B/C, mỗi buổi 5 bài × 3 set, thêm được từ màn chào, Lịch tập trống và bảng + Ngày tập ("Thêm giáo án tại nhà", cộng 3 ngày vào giáo án đang xem); HLV thêm cho học viên rồi gửi như giáo án thường; không có chống ghế / xà kép để bảo vệ vai, cổ tay (BR-45.1).

#### Scenario: bai-khong-ta.tai-nha.noi-dung
- **WHEN** người dùng dùng mẫu Tại nhà
- **THEN** buổi A gồm hít đất quỳ gối, squat, chèo gầm bàn co gối, cầu mông, dead bug
- **AND** buổi B gồm hít đất tay hẹp tựa bàn, chùng chân lùi, chèo gầm bàn, nhón bắp chân trên bậc, gập bụng chéo
- **AND** buổi C gồm hít đất quỳ gối, squat, superman, nhón bắp chân, dead bug

#### Scenario: bai-khong-ta.tai-nha.them
- **GIVEN** giáo án đang có 2 ngày
- **WHEN** người dùng bấm "Thêm giáo án tại nhà"
- **THEN** giáo án có 5 ngày, 3 ngày mới mỗi ngày 5 bài × 3 set

### Requirement: Nấc bài dễ → khó
App SHALL có nấc bài (dễ → khó) cho 10 họ: hít đất (tựa tường → tựa bàn → quỳ gối → chuẩn → chân cao), hít đất tay hẹp, squat (ngồi ghế → không tạ → chậm 3 giây → split squat → Bulgarian), chùng chân, chèo gầm bàn (co gối → duỗi chân → chân kê ghế), superman, cầu mông (→ 1 chân → hip thrust 1 chân), nhón bắp chân (2 chân → 1 chân), core, bụng chéo; mỗi nấc có hình minh hoạ, cách đặt người, ≥ 3 lời nhắc form (có cách bảo vệ cổ tay/vai ở bài đẩy, kéo) (BR-45.2).

#### Scenario: bai-khong-ta.nac.loi-nhac
- **WHEN** người dùng mở hướng dẫn nấc "Hít đất quỳ gối"
- **THEN** có hình minh hoạ, cách đặt người và ít nhất 3 lời nhắc form

### Requirement: Tăng tiến bài theo nấc
Bài không tạ có nấc SHALL dùng rep 8–15 (bụng/mông 10–15, bắp chân 10–20): 2 buổi liền mọi set đạt rep tối đa → "Nên lên bài khó hơn · <tên>"; 1 buổi → Sắp lên bài khó hơn; 2 buổi liền có set dưới rep tối thiểu → "Nên xuống bài dễ hơn"; nấc khó nhất đạt trần → làm chậm hoặc thêm set; còn lại giữ, thêm 1 rep mỗi set; không bao giờ gợi ý kg và không có lộ trình kg (BR-45.3).

#### Scenario: bai-khong-ta.nac.len-kho
- **GIVEN** bài "Hít đất quỳ gối" rep tối đa 15, hai buổi liền mọi set 15 rep
- **WHEN** app tính gợi ý
- **THEN** nhãn là "Nên lên bài khó hơn · Hít đất chuẩn" và không có số kg

### Requirement: Chuyển nấc trong Sửa bài
Form sửa bài không tạ SHALL ẩn phần mức tạ, hiện danh sách nấc và nút Chuyển sang nấc khác; nấc cũ thành bài thay thế (giữ lịch sử từng nấc) (BR-45.4).

#### Scenario: bai-khong-ta.nac.chuyen
- **WHEN** người dùng chuyển "Squat không tạ" sang "Split squat"
- **THEN** Split squat thành bài chính, Squat không tạ thành bài thay thế giữ lịch sử

### Requirement: Kiểu tải theo bài
Mỗi bài SHALL có một kiểu tải: tạ thường; không tạ có thể ôm/đeo thêm tạ (gập bụng, hít xà, xà kép, duỗi lưng, chống ghế, cầu mông, chùng chân, hít đất…) với số kg = tạ thêm, 0 = chỉ trọng lượng cơ thể; không tạ thuần (nâng gối/chân, lăn bánh xe, dead bug, bird dog, superman, nordic, dây kháng lực…); máy trợ lực (số kg = trợ lực, càng ít càng nặng); bài tính giây (plank, plank nghiêng, Copenhagen plank: ô Rep ghi số giây); bài giáo án tại nhà luôn là không tạ thuần (BR-46.1).

#### Scenario: bai-khong-ta.kieu-tai.plank
- **WHEN** người dùng thêm bài "Plank"
- **THEN** bài là bài tính giây, cột rep ghi "Giây"

### Requirement: Bài 0 kg không gợi ý +kg
Bài đang ở 0 kg SHALL không bao giờ được gợi ý "+kg": tăng rep (bài giây +5 giây, trần 60); đạt trần 2 buổi liền thì lên nấc nếu có (nâng chân nằm → nâng gối ghế chống → nâng chân thẳng ghế chống → nâng chân treo; gập bụng → gập bụng ghế dốc); bài ôm được tạ mà không có nấc → "Nên ôm/đeo thêm tạ · 2,5 kg" kèm cách ôm/đeo; còn lại → Làm khó hơn (làm chậm, thêm set, dây cứng hơn, nâng 1 chân…); bài đã ôm tạ (> 0 kg) tăng kg như bài tạ (BR-46.2).

#### Scenario: bai-khong-ta.goi-y.om-ta
- **GIVEN** bài "Hít xà" 0 kg đạt rep trần 2 buổi liền và không có nấc khó hơn
- **WHEN** app tính gợi ý
- **THEN** nhãn là "Nên ôm/đeo thêm tạ · 2,5 kg"

#### Scenario: bai-khong-ta.goi-y.plank-them-giay
- **GIVEN** bài plank 30 giây, mọi set đạt mục tiêu
- **WHEN** app tính gợi ý
- **THEN** gợi ý thêm 5 giây, không có số kg

### Requirement: Máy trợ lực
Bài máy trợ lực SHALL: đủ set × rep 2 buổi liền → "Nên giảm trợ lực · −5 kg" (trợ lực ≥ 20 kg, dưới thì −2,5); còn ≤ 1 nấc trợ lực → chuyển sang bài không hỗ trợ; 2 buổi liền hụt rep → "Nên tăng trợ lực"; không có lộ trình kg, không báo kỷ lục 1RM (BR-46.3).

#### Scenario: bai-khong-ta.tro-luc.giam
- **GIVEN** hít xà máy hỗ trợ trợ lực 30 kg, đủ set × rep 2 buổi liền
- **WHEN** app tính gợi ý
- **THEN** nhãn là "Nên giảm trợ lực · −5 kg"

### Requirement: Nhãn theo kiểu tải
App SHALL ghi cột kg khi tập là "Kg tạ thêm" / "Kg trợ lực", cột rep của plank là "Giây"; bài 0 kg ghi "Thêm rep" / "Thêm giây" / "Làm khó hơn" thay cho "Giữ mức tạ"; mức đang tập của máy trợ lực ghi "… kg trợ lực" (BR-46.4).

#### Scenario: bai-khong-ta.nhan.tro-luc
- **WHEN** màn tập hiện bài máy trợ lực
- **THEN** cột kg ghi "Kg trợ lực"

### Requirement: Tấn tạ với bài không tạ
Tiến độ SHALL chỉ tính vào tấn tạ phần tạ ôm/đeo thêm, không tính kg trợ lực, và ghi "(n set không tạ/máy trợ lực, không tính tấn)" (BR-46.5, BR-48.2).

#### Scenario: bai-khong-ta.tan.tro-luc
- **GIVEN** tuần có 3 set máy trợ lực 30 kg × 8
- **WHEN** Tiến độ tính tấn tạ tuần
- **THEN** 3 set đó không cộng vào tấn và dòng chú thích ghi 3 set không tính tấn

### Requirement: Nhãn "Không tạ"
Màn hình SHALL không còn chữ "tự trọng"; mọi chỗ hiện số tạ 0 kg ghi "Không tạ" (Lịch tập, Kế hoạch tuần, ô Lần trước "Không tạ × 10·10·9", danh sách đổi bài, lịch sử trong bảng sửa bài); thiết bị body only trong thư viện hình ghi "không tạ"; ô ghép tên bài có lựa chọn "không tạ"; lời nhắc set khởi động và buổi đầu ghi "Bài không dùng tạ: làm 1 set chậm ×10–12…"; bảng nấc ghi "Nấc bài · dễ → khó" (BR-48.1, BR-48.2).

#### Scenario: bai-khong-ta.nhan.lan-truoc
- **GIVEN** lần trước bài squat không tạ làm 10, 10, 9 rep
- **WHEN** màn tập hiện ô Lần trước
- **THEN** ô ghi "Không tạ × 10·10·9"

### Requirement: Tên bài tại nhà mới
App SHALL dùng tên: Squat không tạ · Chùng chân lùi không tạ · Chùng chân đi bộ không tạ · Superman nằm sấp · Cầu mông không tạ · Dead bug nằm ngửa · Nâng chân nằm trên thảm · Russian twist không tạ (giữ tên tiếng Anh trong ngoặc); bài tạo trước đây tự đổi sang tên mới khi mở app, giữ rep, mức, lịch sử; tên cũ vẫn có hướng dẫn và tìm được bằng từ khoá "tự trọng" (BR-48.3).

#### Scenario: bai-khong-ta.ten.doi-ten-cu
- **GIVEN** dữ liệu cũ có bài "Squat tự trọng" với lịch sử 4 buổi
- **WHEN** app mở
- **THEN** bài tên "Squat không tạ" và vẫn có 4 buổi lịch sử
