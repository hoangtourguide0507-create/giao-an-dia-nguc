# sync

## Purpose
Đồng bộ HLV ⇄ học viên qua máy chủ Cloudflare Worker của HLV (`push-server/`, đường `/s/*`): đăng ký HLV, nối máy học viên, gửi/kéo buổi tập, giáo án một chiều, xung đột, trạng thái, lỗi bị từ chối. Khái niệm: [Đồng bộ](/knowledge/domain/dong-bo.md), [Hướng dữ liệu](/knowledge/domain/huong-du-lieu.md), [Bản ghi máy chủ](/knowledge/data/may-chu-rec.md).

## Requirements

### Requirement: Dữ liệu trên máy, máy chủ của HLV
App SHALL lưu dữ liệu trên máy người dùng (IndexedDB) và chạy đủ tính năng tập khi không có mạng; không có máy chủ của nhà phát triển; đồng bộ HLV ⇄ học viên chỉ đi qua máy chủ Cloudflare của HLV (BR-00.1).

#### Scenario: sync.nguyen-tac.offline
- **GIVEN** máy vai HV không có mạng
- **WHEN** học viên mở app, tập và lưu buổi
- **THEN** mọi thao tác chạy bình thường, không có lỗi, buổi chờ gửi

### Requirement: HLV đăng ký bằng mã QR HLV
HLV SHALL đăng ký bằng mã QR HLV `GAH1` (quét camera, dán mã hoặc chọn ảnh); mã sai hoặc máy chủ không nhận thì báo "Mã HLV không đúng" và không lưu khoá; khoá HLV chỉ nằm trên máy này (BR-24.1).

#### Scenario: sync.dang-ky.thanh-cong
- **WHEN** người dùng quét mã `GAH1` hợp lệ
- **THEN** máy có vai HLV và khoá lưu trong `settings.sync`

### Requirement: HLV thêm học viên
HLV thêm học viên SHALL nhập tên rồi nhận thẻ QR `GAV1` có mã học viên và khoá riêng, cùng ô mã để sao chép; thẻ dùng lâu dài; hai học viên trùng tên có hai mã khác nhau; máy HLV có sẵn hồ sơ cho học viên đó (BR-24.2, BR-24.4).

#### Scenario: sync.them-hv.trung-ten
- **WHEN** HLV thêm hai học viên cùng tên "An"
- **THEN** hai thẻ có mã học viên khác nhau và máy có hai hồ sơ

### Requirement: Học viên nối máy
Học viên quét thẻ `GAV1` (camera, dán mã, hoặc ảnh) SHALL được máy chủ cấp khoá riêng cho máy và thấy "Đã nối với HLV · <tên>"; tối đa 5 máy mỗi học viên (máy thứ 6 đẩy máy cũ nhất); khi nối, buổi đã gửi trước đó tự kéo về (BR-24.3, BR-27.5).

#### Scenario: sync.noi.may-thu-sau
- **GIVEN** học viên đã nối 5 máy
- **WHEN** học viên nối máy thứ 6
- **THEN** máy thứ 6 được nối và máy nối lâu nhất mất khoá

#### Scenario: sync.noi.keo-lai
- **GIVEN** học viên đã gửi 12 buổi từ máy cũ
- **WHEN** học viên nối máy mới trống
- **THEN** máy mới có 12 buổi

### Requirement: Buổi tập tự gửi
Máy học viên (và máy HLV với hồ sơ HLV) SHALL tự gửi buổi đã tập lên máy chủ khoảng 1,5 giây sau khi lưu và gửi lại khi mở app hoặc có mạng; buổi đã gửi không gửi lại; buổi đang tập dở không gửi; buổi gửi kèm khoá bài `k`, khởi động `wu` và kcal đồng hồ (BR-24.6, BR-33.1, BR-50.1).

#### Scenario: sync.gui-buoi.online
- **WHEN** học viên lưu buổi khi có mạng
- **THEN** buổi được `POST /s/ghi` trong khoảng 1,5 giây với `k = buoi:<id>`

#### Scenario: sync.gui-buoi.offline
- **GIVEN** không có mạng
- **WHEN** học viên lưu 2 buổi
- **THEN** 2 buổi lưu trên máy, `state.sync.sent` chưa có hai buổi đó và không có lỗi hiện ra

#### Scenario: sync.gui-buoi.resync
- **GIVEN** 2 buổi chờ gửi
- **WHEN** sự kiện `online` xảy ra
- **THEN** 2 buổi được gửi và đánh dấu đã gửi; lượt sau không gửi lại

### Requirement: Máy HLV kéo buổi
Máy HLV SHALL kéo buổi học viên đã gửi khi mở app, khi quay lại app, khi có mạng và mỗi 20 giây khi app đang hiện; buổi chỉ ghi đè bản cũ hơn và được ghi đúng vào hồ sơ học viên; máy chủ trả nhiều trang thì kéo hết các trang (BR-24.4, BR-24.24).

#### Scenario: sync.keo.dung-ho-so
- **GIVEN** học viên "An" vừa gửi một buổi
- **WHEN** máy HLV đồng bộ
- **THEN** buổi nằm trong hồ sơ "An", không nằm trong hồ sơ đang mở khác

### Requirement: Giáo án một chiều HLV → học viên
Máy HLV SHALL gửi giáo án của mỗi học viên (`plan@hlv`) khi giáo án đổi; máy học viên nhận trong vòng 20 giây và thay hẳn giáo án trên máy bằng bản HLV (không hộp thoại xung đột; giữ mã bài khớp để lịch sử không mất; mức tạ đang tập theo bản mới hơn `kgSetAt`); giáo án HLV trống không xoá giáo án đang có; máy học viên không bao giờ gửi giáo án lên (`plan@hv`) (BR-24.9, BR-27.6, BR-35.4, BR-35.5).

#### Scenario: sync.giao-an.thay-han
- **GIVEN** máy học viên có giáo án cũ 3 ngày
- **WHEN** máy nhận giáo án HLV 4 ngày
- **THEN** giáo án trên máy là đúng 4 ngày của HLV và lịch sử các bài cùng mã vẫn còn

#### Scenario: sync.giao-an.trong
- **WHEN** máy học viên nhận giáo án HLV không có ngày nào
- **THEN** giáo án trên máy không đổi

#### Scenario: sync.giao-an.offline
- **GIVEN** máy HLV mất mạng
- **WHEN** HLV sửa giáo án của học viên
- **THEN** giáo án lưu trên máy HLV và trạng thái gửi giữ "lần cuối lúc" cũ

#### Scenario: sync.giao-an.resync
- **GIVEN** giáo án học viên đã sửa khi mất mạng
- **WHEN** máy HLV có mạng lại
- **THEN** giáo án được gửi và máy học viên nhận trong vòng 20 giây khi đang mở

### Requirement: Xung đột buổi tập
Buổi tập SHALL tự gộp, không hỏi: cùng mã thì bản có thời điểm mới hơn thắng; khác mã cùng ngày và tên buổi thì giữ cả hai; mức tạ của cùng bài thì mức có thời điểm mới hơn thắng (BR-24.18).

#### Scenario: sync.xung-dot.cung-ma
- **GIVEN** buổi X trên máy sửa lúc 10:00, trên máy chủ sửa lúc 11:00
- **WHEN** máy đồng bộ
- **THEN** máy giữ bản 11:00

### Requirement: Xoá buổi đồng bộ
Học viên xoá buổi SHALL làm máy HLV cũng xoá, trừ khi buổi được sửa sau lần xoá (so thời điểm theo đồng hồ của hai máy) (BR-24.18 phần Xoá buổi).

#### Scenario: sync.xoa-buoi.sua-sau
- **GIVEN** buổi bị xoá lúc 10:00 nhưng có bản sửa lúc 10:30
- **WHEN** máy HLV đồng bộ
- **THEN** buổi vẫn còn

### Requirement: Trạng thái gửi
Máy học viên SHALL hiện "Đã gửi xong · lần cuối lúc …", "Chờ gửi N buổi" hoặc "Chưa gửi được: không liên lạc được máy chủ"; thẻ "Lưu trên máy này" đổi tiêu đề thành "Đã đồng bộ với server" khi dữ liệu đã được gửi lên máy chủ (BR-24.15, BR-27.8).

#### Scenario: sync.trang-thai.cho-gui
- **GIVEN** 3 buổi chưa gửi do mất mạng
- **WHEN** học viên mở Tài khoản
- **THEN** thẻ đồng bộ ghi "Chờ gửi 3 buổi"

### Requirement: Chỉ đồng bộ tự động
App SHALL tự gửi và kéo dữ liệu khi mở app, có mạng, quay lại app và mỗi 20 giây; không có nút tay nào đẩy hay kéo dữ liệu, không có Khôi phục bằng Face ID, Khôi phục từ máy chủ, Hoàn tác khôi phục, Hoàn tác giáo án, Chuyển học viên có sẵn, Ngắt kết nối / Ngắt đăng ký trên máy này; dữ liệu đã lưu giữ nguyên (BR-24.22, BR-27.5, BR-27.6).

#### Scenario: sync.tu-dong.khong-nut-tay
- **WHEN** máy HV mở thẻ đồng bộ ở Tài khoản
- **THEN** không có nút gửi, kéo, khôi phục hay ngắt kết nối

### Requirement: Máy HLV trống tự có học viên
HLV đăng nhập bằng QR HLV trên máy chưa có hồ sơ học viên SHALL tự lấy danh sách học viên trên máy chủ, tạo hồ sơ cho từng người (gắn thẻ có sẵn, không tạo thẻ mới), nhận giáo án HLV đã gửi và kéo lại toàn bộ buổi; học viên thêm từ máy HLV khác cũng được nhận khi đồng bộ; hồ sơ đã có ngày tập không bị giáo án máy chủ đè (BR-24.24).

#### Scenario: sync.hlv-trong.nhan-hoc-vien
- **GIVEN** máy chủ có 3 học viên với giáo án và buổi tập
- **WHEN** HLV quét QR HLV trên máy trống
- **THEN** máy có 3 hồ sơ học viên với giáo án và buổi tập, không có thẻ mới

### Requirement: Máy chủ không còn công nhận máy
Khi máy chủ trả 401/403 (thẻ bị thu hồi hoặc khoá, máy chủ được làm mới) — khác với mất mạng — thẻ Máy chủ đồng bộ mới SHALL báo đỏ bằng tiếng Việt rằng máy chủ không còn công nhận máy, dữ liệu trên máy còn nguyên, đừng đăng xuất; toast một lần khi lỗi mới xuất hiện; app ngừng gọi máy chủ 5 phút giữa các lần thử (BR-24.25).

#### Scenario: sync.tu-choi.bao-do
- **WHEN** máy chủ trả 403 cho lượt gửi buổi
- **THEN** thẻ đồng bộ báo đỏ, toast hiện một lần và dữ liệu trên máy không đổi

#### Scenario: sync.tu-choi.mat-mang-khac
- **WHEN** lượt gửi lỗi vì không có mạng
- **THEN** thẻ ghi "Chưa gửi được: không liên lạc được máy chủ", không báo đỏ

#### Scenario: sync.tu-choi.noi-lai
- **GIVEN** máy HV đang có lỗi bị từ chối
- **WHEN** học viên nối lại bằng thẻ QR mới
- **THEN** lỗi mất và mọi buổi đã tập được gửi lại (không báo cho HLV)

### Requirement: Nối lại sau khi bị từ chối
Thẻ báo lỗi bị từ chối SHALL hướng dẫn học viên nhắn HLV nhận thẻ mới và chạm Nối lại bằng thẻ QR, HLV chạm Quét lại mã HLV; nối lại thành công thì lỗi mất, dữ liệu trên máy giữ nguyên và mọi buổi đã tập được gửi lại (BR-24.25).

#### Scenario: sync.tu-choi.nut-hlv
- **GIVEN** máy HLV bị máy chủ trả 401
- **WHEN** HLV mở thẻ đồng bộ
- **THEN** thẻ có nút Quét lại mã HLV

### Requirement: Lời nhắc xin giáo án
Máy HV SHALL gửi lời nhắc xin giáo án bằng bản ghi `xin@hv` (id cố định `xin`, không có nội dung riêng ngoài thời điểm), một chiều HV → máy chủ → HLV; máy chủ SHALL từ chối bản ghi `xin@hv` do HLV gửi (403) và id khác `xin`; lời nhắc chưa gửi được giữ lại và gửi khi có mạng, tối đa một lần mỗi 12 giờ; HLV gửi giáo án có ngày tập thì lời nhắc coi như đã xử lý; app cũ và máy chủ cũ bỏ qua hoặc từ chối loại lạ mà không báo lỗi (BR-37).

#### Scenario: sync.xin-giao-an.hv-gui
- **GIVEN** máy HV nối thẻ và chưa có giáo án
- **WHEN** học viên bấm nhắc
- **THEN** máy chủ có bản ghi `xin@hv` id `xin` của học viên

#### Scenario: sync.xin-giao-an.hlv-bi-tu-choi
- **WHEN** khoá HLV gửi bản ghi `xin@hv`
- **THEN** máy chủ trả 403 "Bản ghi này thuộc phía khác"

#### Scenario: sync.xin-giao-an.offline
- **GIVEN** máy HV mất mạng khi bấm nhắc
- **WHEN** có mạng lại
- **THEN** lời nhắc gửi ở lượt kế tiếp (`.resync`: máy mới nối không gửi lại lời nhắc cũ)

#### Scenario: sync.xin-giao-an.may-chu-cu
- **GIVEN** Worker chưa cập nhật nên từ chối loại bản ghi
- **WHEN** máy HV gửi lời nhắc
- **THEN** app giữ lời nhắc, không báo lỗi và thử lại ở lượt sau

#### Scenario: sync.xin-giao-an.may-chua-vai
- **GIVEN** máy chưa có vai (không có kênh đồng bộ)
- **WHEN** Lịch tập hiện
- **THEN** không có lời nhắc nào được gửi

### Requirement: Giữ bản gửi khi giáo án có gợi ý chưa báo
Khi máy HLV sắp gửi `plan@hlv` mà giáo án có bộ gợi ý giáo án chưa báo (chữ ký chưa có trong `ruleSeen` của hồ sơ), app SHALL giữ bản gửi đó, báo HLV một lần và ghi trạng thái gửi "Chưa gửi · có điều cần xem" cùng nút Gửi ngay; HLV chọn Vẫn gửi, hoặc lưu giáo án lần nữa sau khi đã được báo, thì giáo án gửi đi; giáo án không có gợi ý, hoặc có bộ gợi ý đã báo, SHALL gửi bình thường như trước (BR-35).

#### Scenario: sync.giu-ban-gui.lan-dau
- **GIVEN** HLV lưu giáo án của An có ngày 2 bài, bộ gợi ý chưa báo
- **WHEN** đến lượt gửi sau 1,5 giây
- **THEN** giáo án chưa gửi, trạng thái ghi "Chưa gửi · có điều cần xem" và hộp nhắc hiện một lần

#### Scenario: sync.giu-ban-gui.van-gui
- **GIVEN** giáo án của An đang bị giữ
- **WHEN** HLV chọn Vẫn gửi
- **THEN** giáo án gửi lên máy chủ và học viên nhận ở lượt đồng bộ kế tiếp

#### Scenario: sync.giu-ban-gui.da-bao-gui-binh-thuong
- **GIVEN** bộ gợi ý đã báo rồi
- **WHEN** HLV lưu thêm một thay đổi giáo án
- **THEN** giáo án gửi bình thường, không giữ

#### Scenario: sync.giu-ban-gui.offline
- **GIVEN** HLV đang offline và giáo án có gợi ý đã báo
- **WHEN** có mạng lại
- **THEN** bản chưa gửi được gửi ở lượt kế tiếp (`.resync` theo requirement Giáo án một chiều)

#### Scenario: sync.giu-ban-gui.hv-khong-anh-huong
- **GIVEN** máy vai HV
- **WHEN** đồng bộ chạy
- **THEN** không có bản giữ nào và việc nhận giáo án HLV không đổi
