# hlv

## Purpose
Tính năng của máy HLV với học viên: Phòng HLV, thẻ học viên, giáo án HLV (khoá, ghi chú, trạng thái gửi), chế độ Đã tập, chất lượng buổi, lịch sử học viên chỉ đọc, tạo giáo án từ lịch sử. Khái niệm: [Vai của máy](/knowledge/domain/vai-may.md), [Hướng dữ liệu](/knowledge/domain/huong-du-lieu.md). Hồ sơ tự tập của HLV: spec `ho-so-hlv`.

## Requirements

### Requirement: Phòng HLV
Máy HLV SHALL có Phòng HLV ở đầu Trang chủ gồm: tổng quan cả đội (buổi/tấn tạ 7 ngày, bài đã lên tạ 4 tuần, số bài nên lên tạ, người cần để ý), lưới hoạt động 14 ngày; Việc cần làm (học viên đang tập · chưa tập buổi nào (mở Thẻ QR) · ≥ 4 ngày chưa tập · đang đau · ô bài nên đổi); hồ sơ HLV không nằm trong Phòng HLV (BR-12.5; mục duyệt kế hoạch tuần đã bỏ).

#### Scenario: hlv.phong.chua-tap-mo-qr
- **GIVEN** học viên "An" chưa tập buổi nào
- **WHEN** HLV chạm mục "An chưa tập buổi nào" trong Việc cần làm
- **THEN** sheet Thẻ QR của "An" mở

#### Scenario: hlv.phong.khong-duyet-ke-hoach
- **GIVEN** học viên "An" đã tập trong tuần
- **WHEN** Phòng HLV hiện
- **THEN** không có mục "Duyệt kế hoạch tuần cho An" và tổng quan có ô "bài nên lên tạ"

### Requirement: Bảng xếp hạng và thẻ học viên
Phòng HLV SHALL có Bảng xếp hạng khi có từ 4 học viên (tấn tạ 7 ngày / lên tạ 4 tuần / buổi 7 ngày) và thẻ học viên (vòng mục tiêu buổi/7 ngày đổi được 3→6, biểu đồ tấn tạ 8 tuần, chỉ số, lần cuối kèm nhãn chất lượng buổi, Mở hồ sơ, Thẻ QR) (BR-12.5, BR-32.5).

#### Scenario: hlv.phong.xep-hang-it-hoc-vien
- **GIVEN** máy HLV có 3 học viên
- **WHEN** Phòng HLV hiện
- **THEN** không có Bảng xếp hạng

### Requirement: Mọi học viên luôn có thẻ
Mỗi hồ sơ học viên trên máy HLV (mọi hồ sơ trừ hồ sơ HLV) SHALL tự được cấp thẻ QR khi HLV đăng ký, khi có hồ sơ mới và khi mở app; mất mạng thì thử lại; nút Thẻ QR trong Phòng HLV mở đúng thẻ (BR-24.19).

#### Scenario: hlv.the.tu-cap
- **GIVEN** máy HLV vừa thêm hồ sơ học viên "Bình" khi mất mạng
- **WHEN** có mạng lại
- **THEN** "Bình" được cấp thẻ `GAV1` trên máy chủ, không tạo thẻ trùng

### Requirement: Ghi chú HLV cho bài
HLV SHALL viết được ghi chú tối đa 300 ký tự (`hlvNote`) cho bài; học viên thấy ghi chú trong Lịch tập và thẻ bài đang tập; máy không phải HLV chỉ đọc (BR-30.2).

#### Scenario: hlv.ghi-chu.hv-thay
- **GIVEN** HLV ghi "Khuỷu sát thân" cho bài chèo của học viên và giáo án đã gửi
- **WHEN** máy học viên nhận giáo án và mở bài chèo khi tập
- **THEN** thẻ bài hiện "Khuỷu sát thân" và không sửa được

### Requirement: Trạng thái gửi giáo án
Lịch tập của HLV đang xem học viên có thẻ SHALL ghi "Gửi giáo án lần cuối lúc hh:mm" hoặc "Chưa gửi lần nào"; học viên chưa có thẻ thì báo "Học viên chưa có thẻ QR" (BR-30.3).

#### Scenario: hlv.gui-giao-an.trang-thai
- **GIVEN** giáo án học viên gửi thành công lúc 09:15
- **WHEN** HLV mở Lịch tập của học viên
- **THEN** có dòng "Gửi giáo án lần cuối lúc 09:15"

### Requirement: Chế độ Đã tập
Lịch tập của HLV đang xem học viên SHALL có chế độ Giáo án / Đã tập; Đã tập liệt kê 8 tuần gần nhất với số buổi và số ngày giáo án đã tập ("2/2 ngày"), chạm buổi mở chi tiết; đầu chế độ có khối "Theo ngày tập" (mỗi ngày số buổi và ngày gần nhất; mỗi bài kg tốt nhất, kg gần nhất, ▲ ▼ so với buổi trước; bài chính và thay thế cùng ô gộp một dòng tên bài chính); hồ sơ có buổi tập mà chưa có giáo án vẫn hiện Đã tập; máy học viên không có chế độ này (BR-31.1, BR-33.2, BR-34.2, BR-35.8).

#### Scenario: hlv.da-tap.chua-giao-an
- **GIVEN** hồ sơ học viên trên máy HLV có buổi tập nhưng không có ngày tập
- **WHEN** HLV mở Lịch tập
- **THEN** chế độ Đã tập hiện các buổi, không trống

#### Scenario: hlv.da-tap.gop-o
- **GIVEN** học viên tập cả bài chính và bài thay thế cùng ô
- **WHEN** khối Theo ngày tập hiện
- **THEN** hai bài gộp một dòng mang tên bài chính

### Requirement: Kế hoạch cạnh thực tế
Chi tiết buổi tập SHALL hiện cho từng bài "Kế hoạch 3×10 · làm 2/3 set"; bài không còn trong giáo án hiện "Kế hoạch —" (BR-31.2).

#### Scenario: hlv.chi-tiet.ke-hoach
- **GIVEN** bài kế hoạch 3×10, học viên làm 2 set
- **WHEN** HLV mở chi tiết buổi
- **THEN** dòng bài ghi "Kế hoạch 3×10 · làm 2/3 set"

### Requirement: Chất lượng buổi tập
Chi tiết buổi SHALL tính: Hoàn thành = set đã làm / tổng set kế hoạch của các bài còn trong giáo án (drop không tính); Đủ rep = số set có rep ≥ rep mục tiêu; Cảm giác = số set theo Dễ / Vừa / Sát / Hỏng; nhóm cơ và chất lượng tính theo bài thực tế đã tập (BR-32.1–BR-32.3, BR-35.8).

#### Scenario: hlv.chat-luong.can-xem-lai
- **GIVEN** buổi làm 7/9 set kế hoạch
- **WHEN** HLV mở chi tiết buổi
- **THEN** dòng chất lượng ghi "Cần xem lại · hoàn thành 7/9 set (78%)"

#### Scenario: hlv.chat-luong.hv-khong-thay
- **GIVEN** máy vai HV
- **WHEN** học viên mở chi tiết buổi
- **THEN** không có dòng chất lượng

### Requirement: Nhãn chất lượng buổi
App SHALL gán nhãn Cần xem lại nếu hoàn thành < 80% hoặc đủ rep < 70%, Tốt nếu hoàn thành ≥ 95% và đủ rep ≥ 90%, còn lại Ổn; buổi không có set kế hoạch thì không có nhãn; chỉ máy HLV thấy dòng "Chất lượng: nhãn · hoàn thành … · đủ rep … · cảm giác …" (BR-32.4, BR-32.5).

#### Scenario: hlv.chat-luong.tot
- **GIVEN** buổi hoàn thành 9/9 set, đủ rep 9/9
- **WHEN** HLV mở chi tiết buổi
- **THEN** nhãn là Tốt

### Requirement: Buổi học viên gắn đúng bài và ngày
Buổi về máy HLV SHALL được gắn bài theo khoá bài `k` (máy học viên gửi kèm), rồi theo tên; ngày theo tên ngày tập; bài không còn trong giáo án vẫn hiện trong lịch sử theo tên (BR-33.1).

#### Scenario: hlv.gan-bai.theo-khoa
- **GIVEN** học viên đổi tên bài trên máy (cùng khoá `k`)
- **WHEN** máy HLV nhận buổi
- **THEN** buổi được gắn vào đúng bài trong giáo án của HLV

### Requirement: Học viên thấy giáo án HLV vừa chỉnh
Máy học viên nhận giáo án mới SHALL hiện banner "HLV vừa chỉnh giáo án" kèm danh sách ngày/bài đổi (thêm/bỏ ngày, bài, số set×rep, tạ); bấm Đã xem thì ẩn (BR-33.4).

#### Scenario: hlv.giao-an-moi.banner
- **GIVEN** HLV đổi bài chèo từ 3×10 sang 4×8
- **WHEN** máy học viên nhận giáo án và mở Lịch tập
- **THEN** banner liệt kê bài chèo 3×10 → 4×8

### Requirement: Lịch sử học viên chỉ đọc trên máy HLV
Trên hồ sơ học viên, máy HLV SHALL không thêm, sửa, xoá, mở lại, tập tiếp buổi tập; bấm Tập (nút thanh dưới, Tập ngày này, Bắt đầu) chuyển về hồ sơ HLV (`sl:tu-tap`) với toast "Đã chuyển về hồ sơ HLV" và mở bảng chọn buổi theo giáo án HLV; chưa có hồ sơ HLV thì toast "Chưa có hồ sơ HLV" (BR-33.3, BR-35.1, BR-35.2).

#### Scenario: hlv.chi-doc.bam-tap
- **GIVEN** máy HLV đang xem hồ sơ học viên "An"
- **WHEN** HLV bấm nút Tập
- **THEN** app chuyển sang hồ sơ HLV, toast "Đã chuyển về hồ sơ HLV" và bảng chọn buổi mở

### Requirement: Tạo giáo án từ lịch sử
Hồ sơ học viên chưa có ngày tập mà có lịch sử SHALL có nút Tạo giáo án từ lịch sử (máy HLV): mỗi tên ngày thành một ngày, mỗi bài thành một bài với set, rep, mức tạ từ buổi gần nhất; buổi cũ được gắn lại vào bài/ngày mới (BR-35.6).

#### Scenario: hlv.tu-lich-su.tao
- **GIVEN** học viên có buổi "Ngực" và "Lưng", chưa có giáo án
- **WHEN** HLV bấm Tạo giáo án từ lịch sử
- **THEN** giáo án có 2 ngày "Ngực" và "Lưng" với mức tạ từ buổi gần nhất

### Requirement: Lịch sử trong màn sửa bài
HLV sửa bài của học viên SHALL thấy 3 buổi gần nhất của bài (và bài cùng ô) và kg tốt nhất (BR-35.7).

#### Scenario: hlv.sua-bai.lich-su
- **WHEN** HLV mở form sửa bài của học viên
- **THEN** form có 3 buổi gần nhất và kg tốt nhất của bài

### Requirement: Việc cần làm: học viên đang chờ giáo án
Phòng HLV SHALL thêm mục "<tên> đang chờ giáo án" vào Việc cần làm khi học viên có lời nhắc `xin@hv` chưa xử lý; chạm mở hồ sơ học viên ở Lịch tập; mục biến mất khi giáo án của học viên có ít nhất một ngày tập sau thời điểm nhắc; máy HLV lưu thời điểm nhắc ở `planAsk` của hồ sơ học viên (BR-26, BR-35).

#### Scenario: hlv.cho-giao-an.hien-muc
- **GIVEN** học viên "An" chưa có giáo án và vừa nhắc
- **WHEN** Phòng HLV hiện
- **THEN** Việc cần làm có "An đang chờ giáo án"

#### Scenario: hlv.cho-giao-an.gui-xong-het-muc
- **GIVEN** mục "An đang chờ giáo án" đang hiện
- **WHEN** HLV gửi giáo án có ngày tập cho An
- **THEN** mục biến mất

#### Scenario: hlv.cho-giao-an.hv-khong-thay
- **GIVEN** máy vai HV
- **WHEN** Trang chủ hiện
- **THEN** không có mục "đang chờ giáo án" nào

### Requirement: Nhắc HLV về giáo án sai luật
Máy HLV SHALL báo một lần cho mỗi bộ gợi ý giáo án (chữ ký `ruleSeen` theo hồ sơ): giáo án đã gửi học viên mà có gợi ý chưa báo thì hiện mục trong Việc cần làm của Phòng HLV ("Giáo án của <tên> có N điều cần xem"); giáo án sắp gửi mà có gợi ý chưa báo thì hiện hộp nhắc với Xem giáo án và Vẫn gửi; bộ gợi ý đã báo rồi SHALL không báo lại, và HLV vẫn gửi được giáo án còn sai luật (BR-02.1, BR-35).

#### Scenario: hlv.nhac-luat.giao-an-da-gui
- **GIVEN** học viên "An" đã nhận giáo án có ngày 2 bài và chưa từng được báo
- **WHEN** Phòng HLV hiện
- **THEN** Việc cần làm có "Giáo án của An có 1 điều cần xem" và chạm mở hồ sơ An

#### Scenario: hlv.nhac-luat.chi-mot-lan
- **GIVEN** HLV đã xem mục nhắc của An và không sửa giáo án
- **WHEN** Phòng HLV hiện lại
- **THEN** mục nhắc không còn hiện cho đúng bộ gợi ý đó

#### Scenario: hlv.nhac-luat.goi-y-moi-bao-lai
- **GIVEN** giáo án của An đã báo về ngày 2 bài
- **WHEN** HLV sửa tạo thêm ngày 9 bài
- **THEN** bộ gợi ý mới chưa báo nên được báo một lần

#### Scenario: hlv.nhac-luat.vi-pham-van-gui
- **GIVEN** HLV nhận hộp nhắc và chọn Vẫn gửi
- **WHEN** giáo án gửi
- **THEN** học viên nhận giáo án nguyên trạng và hộp nhắc không hiện lại cho bộ gợi ý đó

#### Scenario: hlv.nhac-luat.hv-khong-thay
- **GIVEN** máy vai HV
- **WHEN** Trang chủ hiện
- **THEN** không có Việc cần làm hay hộp nhắc về giáo án sai luật
