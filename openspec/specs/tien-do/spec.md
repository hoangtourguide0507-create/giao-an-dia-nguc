# tien-do

## Purpose
Tab Tiến độ phần Sức mạnh: xem theo tuần/tháng, chỉ số và so sánh cùng khoảng ngày, nhóm cơ, vùng cơ 4 tuần, từng bài, danh sách buổi. Tab Cơ thể / Ảnh: spec `co-the`. Khái niệm: [Tổng tạ & so sánh kỳ](/knowledge/domain/tong-ta.md).

## Requirements

### Requirement: Ba tab con
Tiến độ SHALL có 3 tab con Sức mạnh · Cơ thể · Ảnh; thẻ đầu tab Sức mạnh là thẻ vé tóm tắt kỳ đang xem; nút "Bảng HLV" chỉ có trên máy HLV và mở bảng cả nhóm (BR-09.0).

#### Scenario: tien-do.tab.bang-hlv-an
- **GIVEN** máy chưa có vai
- **WHEN** tab Sức mạnh hiện
- **THEN** không có nút "Bảng HLV"

### Requirement: Xem theo tuần hoặc tháng
App SHALL cho xem theo tuần (chấm 7 ngày) hoặc theo tháng (lịch tháng, ngày có buổi tô màu theo ngày tập và viết tắt tên, bấm mở buổi); lùi/tiến kỳ không vượt kỳ hiện tại (BR-09.1).

#### Scenario: tien-do.ky.khong-vuot
- **GIVEN** đang xem tuần hiện tại
- **WHEN** người dùng bấm tiến kỳ
- **THEN** kỳ không đổi

### Requirement: Bốn chỉ số
Kỳ đang xem SHALL có 4 chỉ số buổi · set · tấn tạ (Σ kg × rep, tạ đơn ×2, drop và set khởi động đã bấm tính) · bài lên tạ, cùng tổng kcal kỳ; mũi tên buổi và set so với kỳ trước cùng khoảng ngày; mũi tên tấn tạ là % lệch sức mạnh; không có dòng chú thích khoảng ngày; chỉ đổi cách tính hiển thị, dữ liệu không đổi (BR-09.2, BR-38.5, BR-41.4, BR-50.1).

#### Scenario: tien-do.chi-so.tan-ta-ta-don
- **GIVEN** tuần có 1 set tạ đơn ghi mỗi tay 10 kg × 10
- **WHEN** Tiến độ tính tấn tạ
- **THEN** set đó góp 200 kg

### Requirement: Kỳ so sánh cùng khoảng ngày
Tuần/tháng đang diễn ra SHALL chỉ so với đúng khoảng ngày đã qua của kỳ trước (T2 → thứ N tuần trước; ngày 1 → D tháng trước); kỳ đã qua so cả kỳ với cả kỳ liền trước; hai tháng dài khác nhau thì lấy cả tháng trước và nhân số buổi/set với `ngày kỳ này / ngày kỳ trước` (BR-38.1).

#### Scenario: tien-do.so-sanh.giua-tuan
- **GIVEN** hôm nay thứ Tư
- **WHEN** Tiến độ so tuần này với tuần trước
- **THEN** chỉ buổi từ thứ Hai tới thứ Tư tuần trước được tính

### Requirement: Sức mạnh chỉ so bài chung
% lệch sức mạnh SHALL chỉ tính bài có buổi ở cả hai kỳ (bài chính/thay thế cùng ô tính là một bài); sức mạnh một bài trong một buổi = Σ kg × rep mọi set (tạ đơn ×2, drop tính, deload tính), mỗi kỳ lấy trung bình các buổi có bài; % lệch từng bài rồi trung bình đều; không có bài chung thì không hiện %; hiện ở thẻ vé "Tổng tạ" và mũi tên tấn tạ; số "x tấn" vẫn là tổng thật của kỳ (BR-38.2, BR-38.3, BR-38.4).

#### Scenario: tien-do.suc-manh.trung-binh-deu
- **GIVEN** bài A tăng 10% và bài B giảm 2% giữa hai kỳ
- **WHEN** Tiến độ tính % lệch
- **THEN** % lệch là +4%

#### Scenario: tien-do.suc-manh.khong-bai-chung
- **GIVEN** hai kỳ không có bài chung
- **WHEN** thẻ Tổng tạ hiện
- **THEN** không có % và ghi "chưa so được: tuần trước chưa tập các bài này"

### Requirement: Chú thích so sánh tổng tạ
Thẻ Tổng tạ SHALL ghi thêm "trên N bài tập ở cả hai tuần/tháng" khi có so sánh (BR-44.4).

#### Scenario: tien-do.tong-ta.n-bai
- **GIVEN** 5 bài có ở cả hai tuần
- **WHEN** thẻ Tổng tạ hiện
- **THEN** có dòng "trên 5 bài tập ở cả hai tuần"

### Requirement: Nhóm cơ
App SHALL hiện số set mỗi nhóm cơ (tháng: trung bình mỗi tuần), vùng mục tiêu 10–20 set/tuần và trạng thái Thiếu/Đạt/Cao (BR-09.3).

#### Scenario: tien-do.nhom-co.thieu
- **GIVEN** tuần có 6 set Vai
- **WHEN** mục Nhóm cơ hiện
- **THEN** Vai ở trạng thái Thiếu

### Requirement: Vùng cơ 4 tuần
App SHALL hiện số set 28 ngày theo vùng cơ chi tiết, vùng chính chưa tập, và cặp lệch (ngực trên < 40% ngực giữa, vai sau < 40% vai trước, đùi sau < 40% đùi trước, lưng giữa < 40% xô) (BR-09.4).

#### Scenario: tien-do.vung.lech-vai
- **GIVEN** 28 ngày có 3 set vai sau và 12 set vai trước
- **WHEN** mục Vùng cơ 4 tuần hiện
- **THEN** cặp vai sau / vai trước được báo lệch

### Requirement: Từng bài
App SHALL hiện "Tiến bộ nhiều nhất" (3 bài), "Đang chững" (giảm/đau, 4 bài), "Tất cả bài" theo nhóm cơ có tìm kiếm; chi tiết bài có nhãn gợi ý, mục tiêu kg (nếu có), biểu đồ Mức tạ / 1RM ước tính / Khối lượng (rê để xem giá trị), bảng 40 buổi gần nhất (set, cảm giác, ghi chú, drop, deload) và nút sửa; không có lộ trình theo tuần (BR-09.5).

#### Scenario: tien-do.bai.chi-tiet
- **WHEN** người dùng chạm một bài trong Tất cả bài
- **THEN** bảng chi tiết có ba biểu đồ và bảng buổi gần nhất

#### Scenario: tien-do.bai.khong-lo-trinh
- **WHEN** người dùng mở chi tiết một bài có mục tiêu 50 kg
- **THEN** bảng ghi "Mục tiêu 50 kg" và không có "Lộ trình tăng tạ 8 tuần tới"

### Requirement: Danh sách và xem buổi
Kỳ đang xem SHALL liệt kê buổi (thời lượng, số set, tấn tạ, so lần trước); xem buổi có chỉ số, so lần trước, bảng set, dòng khởi động, Mở lại và Xoá (xác nhận, ghi dấu xoá để đồng bộ); hồ sơ học viên trên máy HLV không có Mở lại / Xoá (BR-09.6, BR-35.2).

#### Scenario: tien-do.buoi.xoa
- **WHEN** người dùng xoá một buổi và xác nhận
- **THEN** buổi biến khỏi danh sách và dấu xoá được ghi để gửi lên máy chủ

#### Scenario: tien-do.buoi.xoa-resync
- **GIVEN** máy HV xoá một buổi đã gửi khi mất mạng
- **WHEN** có mạng lại và máy HLV kéo dữ liệu
- **THEN** buổi đó cũng bị xoá trên máy HLV
