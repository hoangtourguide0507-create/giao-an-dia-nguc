# goi-y-ta

## Purpose
Gợi ý mức tạ từng bài theo lịch sử, chu kỳ deload, đau, kế hoạch tuần và khoá của HLV; mức tăng theo chuẩn; lộ trình; nhãn ngắn. Khái niệm: [Gợi ý mức tạ](/knowledge/domain/goi-y-ta.md), [Chu kỳ & deload](/knowledge/domain/chu-ky.md). Bài không tạ / trợ lực: spec `bai-khong-ta`.

## Requirements

### Requirement: Lịch sử dùng để gợi ý
App SHALL tính gợi ý từ các buổi không deload của bài; "Mức W" = kg cao nhất của buổi gần nhất; mỗi lần tăng là một mức tăng theo chuẩn (BR-05 phần đầu, BR-44.2).

#### Scenario: goi-y-ta.lich-su.bo-deload
- **GIVEN** buổi gần nhất của bài là buổi deload 36 kg, buổi trước đó 40 kg
- **WHEN** app tính W
- **THEN** W = 40 kg

### Requirement: Chưa có lịch sử
Bài chưa có lịch sử SHALL được gợi ý "BẮT ĐẦU" ở mức đang tập nếu có, không thì "BUỔI ĐẦU" (chọn mức làm được 10 rep còn dư 2–3); mức tự sửa mới hơn buổi gần nhất cũng dùng "BẮT ĐẦU" (BR-05.1).

#### Scenario: goi-y-ta.dau-tien.buoi-dau
- **GIVEN** bài mới, không có mức đang tập, không có lịch sử
- **WHEN** app tính gợi ý
- **THEN** nhãn là "BUỔI ĐẦU"

### Requirement: Tăng theo tuần
Với chế độ mặc định, app SHALL quyết định theo thứ tự ("đạt" = đủ số set ở ≥ W với rep ≥ mục tiêu): đạt nhưng có set Hỏng → GIỮ thêm 1 buổi; đạt và đã qua 6 ngày kể từ buổi đầu tiên ở W → TĂNG TẠ W + 1 mức tăng, rep mục tiêu giảm 2 (không dưới tối thiểu); đạt mà chưa đủ 6 ngày → ĐÃ ĐẠT, hẹn ngày tăng; 3 buổi liền ở W không đạt và không tiến bộ rep → GIẢM ~10%; 2 buổi liền ở W có set dưới rep tối thiểu → GIẢM 1 nấc; còn lại → GIỮ W, mục tiêu mỗi set +1 rep (tối đa rep mục tiêu) (BR-05.2).

#### Scenario: goi-y-ta.tuan.tang
- **GIVEN** bài lớn thân trên W = 40 kg, đạt 3×10, buổi đầu ở 40 kg là 7 ngày trước
- **WHEN** app tính gợi ý
- **THEN** nhãn TĂNG TẠ 42,5 kg, rep mục tiêu 8

#### Scenario: goi-y-ta.tuan.chua-du-6-ngay
- **GIVEN** đạt ở W nhưng buổi đầu ở W là 3 ngày trước
- **WHEN** app tính gợi ý
- **THEN** nhãn ĐÃ ĐẠT kèm ngày sẽ tăng

#### Scenario: goi-y-ta.tuan.hong
- **GIVEN** đạt ở W nhưng một set chấm Hỏng
- **WHEN** app tính gợi ý
- **THEN** nhãn GIỮ ở W

#### Scenario: goi-y-ta.tuan.giam-1-nac
- **GIVEN** 2 buổi liền ở W có set dưới rep tối thiểu
- **WHEN** app tính gợi ý
- **THEN** nhãn GIẢM, mức W − 1 nấc

### Requirement: Tăng theo rep chỉ cho dữ liệu cũ
Chế độ tăng theo rep (double progression) SHALL không có chỗ chọn trên giao diện; dữ liệu cũ đã chọn chế độ này (và tốc độ Thận trọng) được chuyển về Tăng theo tuần / Chuẩn một lần (cờ `mig29`); mã tính vẫn giữ: đạt rep tối đa mọi set 2 buổi liền → tăng 1 mức (rep về tối thiểu); 1 buổi → SẮP TĂNG; 3 buổi không tăng rep → giảm ~10%; 2 buổi dưới tối thiểu → giảm 1 nấc; còn lại giữ, +1 rep/set (BR-05.3).

#### Scenario: goi-y-ta.double.chuyen-mot-lan
- **GIVEN** dữ liệu cũ có `progMode: 'double'` và chưa có cờ `mig29`
- **WHEN** app mở
- **THEN** `progMode` là `linear` và cờ `mig29` được đặt

### Requirement: Tuần deload
Tuần deload (tuần thứ 7 của chu kỳ) SHALL gợi ý DELOAD ~90% W (làm tròn theo nấc), giữ nguyên số set; hết 1 tuần deload mà chưa bấm "Xong deload" thì app tự sang chu kỳ mới với ngày bắt đầu = thứ Hai đầu tiên sau tuần deload (BR-05.4).

#### Scenario: goi-y-ta.deload.chin-muoi
- **GIVEN** W = 50 kg, nấc 2,5, đang tuần deload
- **WHEN** app tính gợi ý
- **THEN** nhãn DELOAD 45 kg, số set không đổi

#### Scenario: goi-y-ta.deload.tu-sang-chu-ky
- **GIVEN** tuần deload đã qua hết mà chưa bấm Xong deload
- **WHEN** app mở vào tuần sau
- **THEN** ngày bắt đầu chu kỳ là thứ Hai sau tuần deload và chip ghi "Tuần 1/6"

### Requirement: Gợi ý khi đau
Bài bị ảnh hưởng bởi đau SHALL được gợi ý: đau nhẹ → giảm ~20% (làm tròn xuống theo nấc), gặp tuần deload thì lấy 80% mức gốc W (không nhân dồn); đau vừa/nặng → NÊN BỎ; mới hết đau (≤ 21 ngày, chưa tập lại bài) → QUAY LẠI ~80% (BR-05.5).

#### Scenario: goi-y-ta.dau.deload-khong-nhan-don
- **GIVEN** W = 20 kg, nấc 2,5, tuần deload, đau nhẹ vùng liên quan
- **WHEN** app tính gợi ý
- **THEN** mức gợi ý 15 kg

### Requirement: Kế hoạch tuần đã duyệt ghi đè
Kế hoạch tuần đã duyệt SHALL ghi đè mức tạ gợi ý với nhãn "ĐÃ DUYỆT" / "TĂNG TẠ" và ghi rõ "bạn chọn giữ mức cũ" hoặc "bạn tự chỉnh" (BR-05.6).

#### Scenario: goi-y-ta.ke-hoach.giu-muc-cu
- **GIVEN** kế hoạch tuần duyệt "Giữ 40 kg" cho bài
- **WHEN** app tính gợi ý trong tuần
- **THEN** mức là 40 kg kèm "bạn chọn giữ mức cũ"

### Requirement: Khoá mức tạ của HLV
Bài bị HLV khoá (`hold`) SHALL không tự lên tạ: gợi ý là GIỮ ở mức hiện tại và bỏ qua kế hoạch tuần; bỏ khoá thì gợi ý trở lại bình thường; chỉ máy HLV đặt khoá; học viên thấy chip "HLV khoá" trong Lịch tập (BR-30.1).

#### Scenario: goi-y-ta.khoa.giu
- **GIVEN** bài đủ điều kiện TĂNG TẠ và có `hold: true`
- **WHEN** app tính gợi ý
- **THEN** nhãn GIỮ ở mức hiện tại

#### Scenario: goi-y-ta.khoa.chip-hv
- **GIVEN** máy HV nhận giáo án có bài `hold: true`
- **WHEN** Lịch tập hiện
- **THEN** bài có chip "HLV khoá"

### Requirement: Kg mỗi tay trong lời gợi ý
Bài tạ đơn ghi mỗi tay SHALL ghi "kg/tay" trong lời gợi ý (BR-05.7).

#### Scenario: goi-y-ta.ta-don.kg-tay
- **WHEN** app gợi ý cho bài tạ đơn ghi mỗi tay
- **THEN** lời gợi ý có "kg/tay"

### Requirement: Mức tăng theo chuẩn
Mức tăng khi đủ điều kiện lên tạ SHALL theo chuẩn 2-for-2 (NSCA/CSCS): thân trên +2,5 kg; tạ đơn +2 kg/tay; thân dưới +5 kg khi đang ≥ 40 kg, dưới 40 kg +2,5 kg; cô lập +2 kg khi ≥ 20 kg, dưới đó +1 kg; không quá 10% mức đang tập (làm tròn xuống theo nấc), tối thiểu 1 nấc; lộ trình 8 tuần và Kế hoạch tuần dùng cùng mức tăng (BR-44.2).

#### Scenario: goi-y-ta.muc-tang.than-duoi
- **GIVEN** bài lớn chân/hông W = 60 kg đủ điều kiện tăng
- **WHEN** app tính mức mới
- **THEN** mức mới 65 kg

#### Scenario: goi-y-ta.muc-tang.tran-10-phan-tram
- **GIVEN** bài lớn chân/hông W = 40 kg, nấc 2,5
- **WHEN** app tính mức mới
- **THEN** mức mới 42,5 kg (+5 vượt 10% nên giảm xuống 4 kg rồi làm tròn xuống theo nấc)

### Requirement: Nhãn ngắn
App SHALL dùng nhãn ngắn "Nên tăng tạ · +5 kg", "Sắp tăng", "Giữ mức tạ", "Nên giảm tạ", "Tuần nhẹ", "Đang đau" ở dòng bài trong Lịch tập, gợi ý từng bài ở Tiến độ và nhãn trong bảng chi tiết bài; câu giải thích dài vẫn ở bảng chi tiết (BR-44.3).

#### Scenario: goi-y-ta.nhan.lich-tap
- **GIVEN** bài lớn chân/hông 60 kg đủ điều kiện tăng
- **WHEN** Lịch tập hiện dòng bài
- **THEN** nhãn ghi "Nên tăng tạ · +5 kg"

### Requirement: Lộ trình
Lộ trình SHALL giả định tuần nào cũng đạt: tăng mỗi `need` tuần (Chuẩn 1, Thận trọng 2) một mức tăng; mỗi 6 tuần có 1 tuần deload (90%), tuần sau quay lại; dự kiến tuần đạt mục tiêu (tối đa 156 tuần); bài không tạ, máy trợ lực và bài 0 kg không có lộ trình kg (BR-05.8, BR-45.3, BR-46.3).

#### Scenario: goi-y-ta.lo-trinh.deload
- **GIVEN** bài 40 kg, chu kỳ đang ở tuần 6
- **WHEN** app dựng lộ trình 8 tuần
- **THEN** tuần kế tiếp là tuần deload ở ~90%, tuần sau đó quay lại mức trước deload
