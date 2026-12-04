# giao-an

## Purpose
Tab Lịch tập: ngày tập, bài tập, bài thay thế, kho bài, giáo án mẫu, quyền sửa theo vai. Khái niệm: [Giáo án](/knowledge/domain/giao-an.md), [Bài tập](/knowledge/domain/bai-tap.md), [Vai của máy](/knowledge/domain/vai-may.md). Giáo án đồng bộ một chiều HLV → học viên, xem spec `sync`.

## Requirements

### Requirement: Ngày tập
App SHALL cho thêm ngày tập (tên bắt buộc, gợi ý nhanh Lưng, Ngực, Chân, Vai, Tay, Push/Pull/Legs, Toàn thân…), đổi tên, đưa lên/xuống và xoá (có xác nhận; lịch sử buổi đã tập vẫn giữ) (BR-02.1).

#### Scenario: giao-an.ngay.xoa-giu-lich-su
- **GIVEN** ngày "Chân" đã có 3 buổi trong lịch sử
- **WHEN** người dùng xoá ngày "Chân" và xác nhận
- **THEN** ngày biến khỏi giáo án và 3 buổi vẫn còn trong Tiến độ

#### Scenario: giao-an.ngay.ten-bat-buoc
- **WHEN** người dùng lưu ngày tập với tên rỗng
- **THEN** app không lưu và báo cần tên

### Requirement: Thẻ ngày tập
Thẻ ngày SHALL hiện số thứ tự, tên, số bài · số set (tính cả 3 set drop) · thời gian dự kiến, các nhóm cơ, trạng thái hồi phục, số bài "▲ lên tạ", lần tập cuối, nhãn "Gợi ý" cho ngày được gợi ý; thẻ đóng hiện dải màu trạng thái gợi ý từng bài; dòng tóm tắt "x bài · x set · thời gian" nằm một hàng ngay dưới tiêu đề ngày (BR-02.2, BR-27.9).

#### Scenario: giao-an.the-ngay.dem-drop
- **GIVEN** ngày có 2 bài 3 set, một bài bật drop set
- **WHEN** Lịch tập hiện
- **THEN** thẻ ghi "2 bài · 9 set" trên một hàng dưới tên ngày

### Requirement: Sắp ngày theo sức khoẻ cơ
Lịch tập SHALL xếp ngày có nhóm cơ chính hồi phục nhiều hơn lên trước (giữ thứ tự gốc khi bằng nhau); số thứ tự theo vị trí hiển thị (BR-27.10).

#### Scenario: giao-an.the-ngay.sap-theo-hoi-phuc
- **GIVEN** ngày 1 "Ngực" tập hôm qua, ngày 2 "Chân" tập 4 ngày trước
- **WHEN** Lịch tập hiện
- **THEN** "Chân" đứng trước "Ngực" với số thứ tự 1

### Requirement: Thuộc tính bài tập
Bài tập SHALL có tên, ô bài (kiểu động tác), vùng cơ (nhóm lớn tự suy ra), mức tạ đang tập, mục tiêu, nấc tạ, số set (1–10), rep mục tiêu / tối thiểu (/ tối đa khi tăng theo rep), nghỉ giữa set (Tự động theo nhịp nghỉ hoặc 30 giây–4 phút), kiểu bài (bài lớn chân/hông · bài lớn thân trên · bài cô lập), drop set, gợi ý khởi động, tạ đơn ghi kg mỗi tay, ảnh máy tập, cách chỉnh máy (BR-02.3).

#### Scenario: giao-an.bai.nghi-tu-dong
- **GIVEN** bài có nghỉ "Tự động" và nhịp nghỉ Chuẩn, kiểu bài lớn thân trên
- **WHEN** người dùng xong một set
- **THEN** đồng hồ nghỉ đặt 90 giây

### Requirement: Thêm bài
App SHALL cho thêm bài theo vùng cơ từ thư viện có hình; hoặc ghép tên (động tác + biến thể + dụng cụ) với kiểu bài, nấc tạ theo dụng cụ (tạ đơn 2,5 kg cho bài mới, bài cũ giữ nấc đã lưu; cáp/máy/tạ đòn 2,5 kg, không tạ 1 kg) và ô bài tự điền; hoặc gõ tên (gợi ý từ thư viện, tự đoán vùng cơ) (BR-02.4).

#### Scenario: giao-an.them-bai.ghep-ten
- **WHEN** người dùng ghép "Đẩy ngực" + "dốc lên" + "tạ đơn"
- **THEN** bài mới có kiểu bài lớn thân trên, nấc 2,5 kg và vùng Ngực trên

### Requirement: Kiểm tra khi lưu bài
App SHALL từ chối lưu bài khi thiếu tên, số set ngoài 1–10, rep mục tiêu nhỏ hơn rep tối thiểu hoặc lớn hơn 50, nấc tạ không dương, hoặc mức tạ âm (BR-02.5).

#### Scenario: giao-an.luu-bai.rep-sai
- **WHEN** người dùng lưu bài với rep mục tiêu 6 và rep tối thiểu 8
- **THEN** bài không được lưu và app báo lỗi rep

### Requirement: Lộ trình trong form bài
Form bài SHALL hiện lộ trình 8 tuần tới theo mức tạ đang tập; có mục tiêu thì báo tuần dự kiến đạt (hoặc "hơn 3 năm") (BR-02.6).

#### Scenario: giao-an.lo-trinh.muc-tieu
- **GIVEN** bài 40 kg, mục tiêu 50 kg
- **WHEN** người dùng mở form sửa bài
- **THEN** form hiện 8 tuần tới và tuần dự kiến đạt 50 kg

### Requirement: Mức tạ đang tập
App SHALL ưu tiên mức tạ sửa tay (ghi thời điểm sửa `kgSetAt`) hơn buổi tập cũ hơn; sau mỗi buổi không deload, mức "đang tập" tự cập nhật bằng kg cao nhất của buổi (BR-02.7).

#### Scenario: giao-an.muc-ta.sau-buoi
- **GIVEN** bài đang 40 kg
- **WHEN** người dùng lưu buổi không deload có set cao nhất 42,5 kg
- **THEN** mức đang tập thành 42,5 kg

#### Scenario: giao-an.muc-ta.sua-tay
- **GIVEN** buổi gần nhất 40 kg, sau đó người dùng sửa tay thành 37,5 kg
- **WHEN** app tính mức cơ sở
- **THEN** mức cơ sở là 37,5 kg

### Requirement: Ảnh máy tập
App SHALL cho chụp hoặc chọn nhiều ảnh máy tập (tối đa 6 mỗi lần), nén mỗi ảnh tới khoảng 230 KB; xoá ảnh phải bấm ✕ hai lần (BR-02.8).

#### Scenario: giao-an.anh.xoa-hai-lan
- **WHEN** người dùng bấm ✕ trên ảnh một lần
- **THEN** ảnh chưa bị xoá cho tới lần bấm thứ hai

### Requirement: Sắp xếp bài và đồng bộ buổi đang tập
App SHALL cho đưa bài lên/xuống trong ngày; nếu đang có buổi của ngày đó thì thứ tự buổi đổi theo, bài mới thêm vào ngày xuất hiện trong buổi, bài bị xoá (chưa tập) rời khỏi buổi (BR-02.9).

#### Scenario: giao-an.sap-xep.buoi-dang-tap
- **GIVEN** đang tập ngày "Ngực"
- **WHEN** người dùng thêm một bài vào ngày "Ngực" trong Lịch tập
- **THEN** bài đó xuất hiện trong buổi đang tập

### Requirement: Xoá bài
App SHALL xoá bài sau khi xác nhận; nếu bài có bài thay thế thì bài thay thế đầu tiên lên làm bài chính; lịch sử giữ nguyên; ghi dấu xoá để đồng bộ (BR-02.10).

#### Scenario: giao-an.xoa-bai.thay-the-len-chinh
- **GIVEN** bài "Đẩy ngực máy" có bài thay thế "Đẩy ngực tạ đơn"
- **WHEN** người dùng xoá bài chính và xác nhận
- **THEN** "Đẩy ngực tạ đơn" thành bài chính của ô và dấu xoá được ghi vào `syncDel`

### Requirement: Bài thay thế
App SHALL cho thêm/sửa bài thay thế cùng nhóm cơ chính với bài chính (bộ chọn gợi ý bài thư viện cùng nhóm, ưu tiên cùng vùng và cùng kiểu động tác; chọn bài khác nhóm cơ chính vẫn lưu được kèm lời nhắc "Bài thay thế khác nhóm cơ chính") và "Làm chính" (bài chính cũ thành bài thay thế); mỗi bài có mức tạ và lịch sử riêng (BR-02.11).

#### Scenario: giao-an.thay-the.lam-chinh
- **WHEN** người dùng bấm "Làm chính" trên bài thay thế
- **THEN** hai bài đổi vai và mỗi bài giữ lịch sử của mình

#### Scenario: giao-an.thay-the.goi-y-cung-nhom
- **GIVEN** bài chính "Đẩy ngực tạ đòn" nhóm Ngực
- **WHEN** HLV thêm bài thay thế
- **THEN** bộ chọn liệt kê bài thư viện nhóm Ngực trước và không liệt kê bài nhóm Lưng

#### Scenario: giao-an.thay-the.khac-nhom-van-luu
- **GIVEN** HLV chọn bài thay thế nhóm Lưng cho bài chính nhóm Ngực
- **WHEN** HLV lưu
- **THEN** bài được lưu kèm lời nhắc "Bài thay thế khác nhóm cơ chính"

### Requirement: Xoay vòng bài
App SHALL nhắc "Đến lúc đổi bài" khi bài chính được giữ ≥ 42 ngày, gợi ý bài thay thế lâu chưa tập nhất (chưa tập lần nào được ưu tiên), và cho "Giữ thêm 2 tuần" (BR-02.12).

#### Scenario: giao-an.xoay-vong.nhac
- **GIVEN** bài chính có `mainSince` 43 ngày trước và có 2 bài thay thế, một bài chưa tập lần nào
- **WHEN** Lịch tập hiện
- **THEN** bài có nhắc "Đến lúc đổi bài" và gợi ý bài chưa tập lần nào

### Requirement: Kho bài
App SHALL có Kho bài liệt kê mọi bài chính và thay thế, tìm theo tên/ô bài, lọc theo nhóm cơ, chạm để sửa; máy vai HV không mở được Kho bài (BR-02.13, BR-35.3).

#### Scenario: giao-an.kho-bai.loc
- **WHEN** người dùng lọc Kho bài theo "Lưng"
- **THEN** chỉ bài nhóm Lưng hiện

### Requirement: Nhóm "Khác" và bài có thể gán nhầm nhóm cơ
App SHALL nhắc gán nhóm cơ cho bài nhóm "Khác" (có gợi ý theo tên), và báo "n bài có thể gán nhầm nhóm cơ" (Trang chủ, gộp với banner nhóm "Khác", và Lịch tập) cho bài tự đặt tên, chưa chọn vùng cơ, mà nhóm đang gán khác nhóm app đoán; nút Kiểm tra nhóm cơ mở bảng gán; app không tự đổi; chạm một nhóm (kể cả nhóm đang gán) thì bài hết bị nghi; gán xong cập nhật cả lịch sử và buổi đang tập (BR-02.14, BR-49.4).

#### Scenario: giao-an.nhom-co.nghi-nham
- **GIVEN** bài tự đặt tên "Leg curl máy" đang gán nhóm "Đùi trước", chưa chọn vùng
- **WHEN** Trang chủ hiện
- **THEN** có banner "1 bài có thể gán nhầm nhóm cơ" và nhóm của bài không tự đổi

#### Scenario: giao-an.nhom-co.giu-nhom
- **GIVEN** bài đang bị nghi gán nhầm
- **WHEN** người dùng chạm đúng nhóm đang gán trong bảng gán nhóm cơ
- **THEN** bài không còn bị nghi

### Requirement: Đoán nhóm cơ theo tên bài
App SHALL đoán nhóm cơ của bài tự đặt tên theo vùng cơ trước, luật cụ thể đứng trước luật chung: Leg curl → Đùi sau, calf raise → Bắp chân, lateral raise / upright row / rear delt fly → Vai, Romanian deadlift → Đùi sau, pull-through / glute kickback → Mông, hanging leg raise → Bụng, wrist curl → Cẳng tay; máy "Hammer" không có chữ curl không bị đoán là Tay trước (BR-49.3).

#### Scenario: giao-an.nhom-co.doan-hammer
- **WHEN** app đoán nhóm cơ cho "Hammer Strength chest press"
- **THEN** kết quả không phải Tay trước

#### Scenario: giao-an.nhom-co.doan-rdl
- **WHEN** app đoán nhóm cơ cho "Romanian deadlift"
- **THEN** kết quả là Đùi sau

### Requirement: Tạ đơn ghi tổng hay mỗi tay
App SHALL cho thiết lập từng bài ghi tổng hay mỗi tay; "Chia đôi" đổi toàn bộ lịch sử sang mỗi tay; đổi kiểu ghi khi đã có lịch sử thì hỏi có quy đổi số cũ không; tổng khối lượng của bài ghi mỗi tay luôn nhân 2 (BR-02.15).

#### Scenario: giao-an.ta-don.chia-doi
- **GIVEN** bài tạ đơn có lịch sử ghi tổng 20 kg
- **WHEN** người dùng bấm "Chia đôi"
- **THEN** lịch sử thành 10 kg mỗi tay

### Requirement: Bỏ ô nấc tạ
Form Thêm/Sửa bài SHALL không có ô "Nấc tạ của máy"; nấc tự theo dụng cụ (tạ đơn 2,5 kg/tay cho bài mới, tạ đòn/máy/cáp 2,5 kg, cô lập 1 kg); bài cũ giữ nấc đã lưu (BR-44.1).

#### Scenario: giao-an.nac.theo-dung-cu
- **WHEN** người dùng thêm bài cáp mới
- **THEN** bài có nấc 2,5 kg và form không có ô nấc tạ

### Requirement: Chỉ máy HLV sửa giáo án
Máy không phải HLV (vai HV hoặc chưa có vai) SHALL không thêm, sửa, xoá, đổi thứ tự ngày/bài/bài thay thế, không chép giáo án, không dùng giáo án mẫu, không mở Kho bài (toast "Giáo án do HLV quản lý"); sửa bài chỉ còn Mức tạ đang tập; vẫn Đổi bài khi tập (chính ↔ thay thế) nhưng không Đặt làm bài chính; chưa có giáo án thì thấy "Chờ HLV gửi giáo án"; máy chưa vai đã có giáo án từ trước giữ giáo án đó ở chế độ chỉ đọc (BR-35.3).

#### Scenario: giao-an.vai.hv-chi-muc-ta
- **GIVEN** máy vai HV có giáo án HLV gửi
- **WHEN** học viên chạm một bài trong Lịch tập
- **THEN** chỉ bảng Mức tạ đang tập mở

#### Scenario: giao-an.vai.hv-cho-giao-an
- **GIVEN** máy vai HV chưa có ngày tập
- **WHEN** Lịch tập hiện
- **THEN** app ghi "Chờ HLV gửi giáo án" thay cho màn tạo giáo án

#### Scenario: giao-an.vai.khong-vai-sua-duoc
- **GIVEN** máy chưa có vai và chưa có ngày tập
- **WHEN** Lịch tập hiện
- **THEN** app ghi "Chờ HLV gửi giáo án", có nút Quét mã QR, không có nút thêm ngày, giáo án mẫu hay Kho bài; ngày tập không thêm được (đảo nghĩa kịch bản cũ "thêm bình thường")

#### Scenario: giao-an.vai.khong-vai-giao-an-cu-chi-doc
- **GIVEN** máy chưa có vai đã có 3 ngày tập từ bản cũ
- **WHEN** người dùng chạm một bài trong Lịch tập
- **THEN** chỉ bảng Mức tạ đang tập mở, không thêm/xoá/đổi thứ tự được ngày hay bài, lịch sử buổi còn nguyên

#### Scenario: giao-an.vai.khong-vai-nhan-giao-an-hlv
- **GIVEN** máy chưa có vai quét thẻ học viên `GAV1` và HLV đã gửi giáo án
- **WHEN** đồng bộ chạy xong (cần mạng)
- **THEN** máy thành vai HV và Lịch tập hiện giáo án HLV gửi
- **WHEN** máy mất mạng sau đó
- **THEN** giáo án đã nhận vẫn xem và tập được offline, mất mạng chỉ chậm giáo án mới (`.offline`, `.resync` theo spec `sync`)

#### Scenario: giao-an.vai.hlv-van-sua
- **GIVEN** máy vai HLV (kể cả hồ sơ tự tập `sl:tu-tap`)
- **WHEN** HLV thêm một ngày tập
- **THEN** ngày được thêm bình thường

### Requirement: Giáo án mẫu cho mọi hồ sơ
Lịch tập SHALL có dòng "Giáo án mẫu · tại nhà / phòng gym" ngay dưới tiêu đề (trên hồ sơ học viên của HLV ghi "Giáo án mẫu cho <tên>"), chỉ hiện trên máy HLV, ẩn trên máy HV và máy chưa vai; banner "Học viên chưa có giáo án" có nút Dùng giáo án mẫu (BR-47.1).

#### Scenario: giao-an.mau.an-tren-hv
- **GIVEN** máy vai HV
- **WHEN** Lịch tập hiện
- **THEN** không có dòng Giáo án mẫu

#### Scenario: giao-an.mau.an-tren-khong-vai
- **GIVEN** máy chưa có vai
- **WHEN** Lịch tập hiện
- **THEN** không có dòng Giáo án mẫu

### Requirement: Áp dụng giáo án mẫu
Bảng Giáo án mẫu SHALL có Tại nhà · không dụng cụ và Phòng gym · 4 ngày; chưa có ngày tập thì Dùng giáo án này; đã có thì Thay giáo án hiện có (hỏi xác nhận; ngày cũ xoá khỏi giáo án, lịch sử buổi giữ nguyên, bài xoá được ghi để đồng bộ) hoặc Thêm vào; xong mở Lịch tập chế độ Giáo án; trên máy HLV giáo án tự gửi sang máy học viên (BR-47.2).

#### Scenario: giao-an.mau.thay-the
- **GIVEN** hồ sơ có 3 ngày tập và lịch sử buổi
- **WHEN** người dùng chọn Phòng gym · 4 ngày → Thay giáo án hiện có và xác nhận
- **THEN** giáo án còn đúng 4 ngày mẫu, lịch sử buổi giữ nguyên, bài cũ có dấu xoá

#### Scenario: giao-an.mau.hlv-tu-gui
- **GIVEN** máy HLV đang xem học viên có thẻ
- **WHEN** HLV áp dụng giáo án mẫu
- **THEN** giáo án được gửi lên máy chủ (`plan@hlv`) ở lượt đồng bộ kế tiếp

### Requirement: Học viên nhắc HLV gửi giáo án
Máy vai HV chưa có ngày tập SHALL hiện nút "Nhắc HLV gửi giáo án" dưới dòng "Chờ HLV gửi giáo án"; bấm thì app gửi lời nhắc cho HLV, ghi "Đã nhắc HLV lúc hh:mm" và khoá nút 12 giờ; khi mất mạng nút ghi "Sẽ gửi khi có mạng"; có giáo án rồi thì nút biến mất; máy chưa vai không có nút (BR-35.3).

#### Scenario: giao-an.nhac-hlv.hv-bam-nut
- **GIVEN** máy vai HV chưa có ngày tập, chưa nhắc lần nào
- **WHEN** học viên bấm "Nhắc HLV gửi giáo án"
- **THEN** app ghi "Đã nhắc HLV lúc hh:mm" và nút bị khoá

#### Scenario: giao-an.nhac-hlv.khoa-12-gio
- **GIVEN** học viên đã nhắc cách đây 3 giờ
- **WHEN** mở lại Lịch tập
- **THEN** nút bị khoá và ghi giờ đã nhắc; sau 12 giờ nút bấm lại được

#### Scenario: giao-an.nhac-hlv.mat-mang
- **GIVEN** máy HV mất mạng
- **WHEN** học viên bấm nút
- **THEN** nút ghi "Sẽ gửi khi có mạng" và lời nhắc gửi ở lần có mạng kế tiếp

#### Scenario: giao-an.nhac-hlv.co-giao-an-het-nut
- **GIVEN** HLV vừa gửi giáo án có ngày tập
- **WHEN** Lịch tập của học viên cập nhật
- **THEN** không còn nút nhắc

#### Scenario: giao-an.nhac-hlv.may-chua-vai-khong-nut
- **GIVEN** máy chưa có vai
- **WHEN** Lịch tập hiện
- **THEN** chỉ có nút Quét mã QR, không có nút nhắc HLV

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

### Requirement: Gợi ý giáo án theo ngày
Máy HLV SHALL hiện gợi ý (nhắc mềm, không chặn lưu hay gửi) trên ngày tập khi: ngày có ít hơn 3 bài; ngày có nhiều hơn 8 bài; hoặc ngày có từ 4 bài trở lên cùng nhóm cơ chính (`muscle`); bài thay thế SHALL không tính vào số bài; ngày chưa có bài SHALL không bị nhắc; gợi ý ghi rõ là gợi ý của app, không phải khuyến nghị chính thức, và không tính vào giới hạn 2 cảnh báo cân vùng cơ mỗi ngày (BR-02.1, BR-39.5).

#### Scenario: giao-an.goi-y.it-bai
- **GIVEN** ngày Ngực có 2 bài
- **WHEN** ngày mở ra trên máy HLV
- **THEN** có gợi ý "buổi hơi ít" và vẫn lưu, gửi được giáo án

#### Scenario: giao-an.goi-y.nhieu-bai
- **GIVEN** ngày có 9 bài
- **WHEN** ngày mở ra trên máy HLV
- **THEN** có gợi ý "buổi dài, khó giữ chất lượng"

#### Scenario: giao-an.goi-y.don-nhom-co
- **GIVEN** ngày có 4 bài cùng nhóm cơ chính Ngực
- **WHEN** ngày mở ra trên máy HLV
- **THEN** có gợi ý dồn nhóm Ngực

#### Scenario: giao-an.goi-y.hai-ba-bai-cung-nhom-on
- **GIVEN** ngày có 3 bài cùng nhóm cơ chính Ngực và tổng 5 bài
- **WHEN** ngày mở ra trên máy HLV
- **THEN** không có gợi ý về số bài hay nhóm cơ

#### Scenario: giao-an.goi-y.bai-thay-the-khong-tinh
- **GIVEN** ngày có 6 bài chính, mỗi bài thêm 2 bài thay thế
- **WHEN** ngày mở ra trên máy HLV
- **THEN** không có gợi ý "buổi dài"

#### Scenario: giao-an.goi-y.hv-khong-thay
- **GIVEN** máy vai HV có giáo án gồm ngày 2 bài
- **WHEN** Lịch tập hiện
- **THEN** không có gợi ý giáo án
