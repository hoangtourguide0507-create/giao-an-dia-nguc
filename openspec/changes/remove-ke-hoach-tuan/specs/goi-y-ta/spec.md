## REMOVED Requirements

### Requirement: Tăng theo tuần
**Reason**: Lên tạ theo cổng 6 ngày / mỗi tuần một lần là phi lý (chủ repo, 05/12/2026).
**Migration**: Thay bằng "Tăng theo rep"; `mig32` đặt `progMode: 'double'` cho mọi hồ sơ.

### Requirement: Tăng theo rep chỉ cho dữ liệu cũ
**Reason**: Tăng theo rep thành cách duy nhất, không còn là chế độ dữ liệu cũ.
**Migration**: Xem requirement "Tăng theo rep"; `mig29` không còn đổi `progMode`.

### Requirement: Kế hoạch tuần đã duyệt ghi đè
**Reason**: Gỡ Kế hoạch tuần.
**Migration**: Gợi ý từng bài không còn bị ghi đè; `mig32` xoá `weekPlans`.

### Requirement: Lộ trình
**Reason**: Lộ trình giả định tuần nào cũng lên tạ, trái với cách tăng theo rep.
**Migration**: Bảng chi tiết bài chỉ ghi mục tiêu kg (nếu có).

## ADDED Requirements

### Requirement: Tăng theo rep
App SHALL gợi ý mức tạ theo khoảng rep tối thiểu–tối đa của bài (mặc định 8–12), không theo lịch tuần: giữ mức và thêm rep mỗi buổi; mọi set đạt rep tối đa 2 buổi liền thì TĂNG 1 mức tăng (rep về tối thiểu); 1 buổi thì SẮP TĂNG; buổi gần nhất có set Hỏng thì GIỮ thêm 1 buổi; luật GIẢM giữ như cũ (3 buổi không tăng rep → ~10%, 2 buổi dưới rep tối thiểu → 1 nấc). Lời gợi ý SHALL không hẹn "tuần này / tuần sau".

#### Scenario: goi-y-ta.rep.tang
- **GIVEN** bài thân trên rep 8–12, W = 40 kg, 2 buổi liền mọi set 12 rep
- **WHEN** app tính gợi ý
- **THEN** nhãn TĂNG TẠ 42,5 kg, rep mục tiêu 8

#### Scenario: goi-y-ta.rep.khong-theo-tuan
- **GIVEN** 2 buổi liền mọi set 12 rep ở 40 kg, cách nhau 1 ngày
- **WHEN** app tính gợi ý
- **THEN** nhãn TĂNG TẠ (không chờ đủ 6 ngày)

#### Scenario: goi-y-ta.rep.chua-du-rep
- **GIVEN** bài rep 8–12, 2 tuần liền đạt 3×10 ở 40 kg
- **WHEN** app tính gợi ý
- **THEN** không TĂNG TẠ, giữ 40 kg

#### Scenario: goi-y-ta.rep.sap-tang
- **GIVEN** buổi gần nhất mọi set 12 rep ở 40 kg, buổi trước chưa đạt
- **WHEN** app tính gợi ý
- **THEN** nhãn SẮP TĂNG ở 40 kg

#### Scenario: goi-y-ta.rep.hong
- **GIVEN** buổi gần nhất mọi set 12 rep ở 40 kg nhưng có set chấm Hỏng
- **WHEN** app tính gợi ý
- **THEN** nhãn GIỮ ở 40 kg

#### Scenario: goi-y-ta.rep.giu
- **GIVEN** buổi gần nhất 9, 9, 8 rep ở 40 kg (rep 8–12)
- **WHEN** app tính gợi ý
- **THEN** nhãn GIỮ, mục tiêu 10, 10, 9 rep

## MODIFIED Requirements

### Requirement: Khoá mức tạ của HLV
Bài bị HLV khoá (`hold`) SHALL không tự lên tạ: gợi ý là GIỮ ở mức hiện tại; bỏ khoá thì gợi ý trở lại bình thường; chỉ máy HLV đặt khoá; học viên thấy chip "HLV khoá" trong Lịch tập (BR-30.1).

#### Scenario: goi-y-ta.khoa.giu
- **GIVEN** bài đủ điều kiện TĂNG TẠ và có `hold: true`
- **WHEN** app tính gợi ý
- **THEN** nhãn GIỮ ở mức hiện tại

#### Scenario: goi-y-ta.khoa.chip-hv
- **GIVEN** máy HV nhận giáo án có bài `hold: true`
- **WHEN** Lịch tập hiện
- **THEN** bài có chip "HLV khoá"

### Requirement: Mức tăng theo chuẩn
Mức tăng khi đủ điều kiện lên tạ SHALL theo chuẩn 2-for-2 (NSCA/CSCS): thân trên +2,5 kg; tạ đơn +2 kg/tay; thân dưới +5 kg khi đang ≥ 40 kg, dưới 40 kg +2,5 kg; cô lập +2 kg khi ≥ 20 kg, dưới đó +1 kg; không quá 10% mức đang tập (làm tròn xuống theo nấc), tối thiểu 1 nấc (BR-44.2).

#### Scenario: goi-y-ta.muc-tang.than-duoi
- **GIVEN** bài lớn chân/hông W = 60 kg đủ điều kiện tăng
- **WHEN** app tính mức mới
- **THEN** mức mới 65 kg

#### Scenario: goi-y-ta.muc-tang.tran-10-phan-tram
- **GIVEN** bài lớn chân/hông W = 40 kg, nấc 2,5
- **WHEN** app tính mức mới
- **THEN** mức mới 42,5 kg (+5 vượt 10% nên giảm xuống 4 kg rồi làm tròn xuống theo nấc)
