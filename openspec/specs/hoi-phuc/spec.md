# hoi-phuc

## Purpose
Độ hồi phục nhóm cơ (72/48 giờ), bài gập hông, gộp nhóm chân, thẻ Độ hồi phục và báo cơ chưa phục hồi cho HLV. Khái niệm: [Độ hồi phục](/knowledge/domain/hoi-phuc.md). Ngưỡng chờ `kiem-chung-y-khoa`.

## Requirements

### Requirement: Độ hồi phục nhóm cơ
App SHALL coi một nhóm cơ "đã tập" khi buổi có ≥ 2 set (gồm drop) cho nhóm đó; cần 72 giờ cho nhóm lớn (Ngực, Lưng, Đùi trước, Đùi sau, Mông) và 48 giờ cho nhóm nhỏ; trạng thái Sẵn sàng (≥ 95%) · Gần đủ (≥ 66%) · Đang hồi phục, kèm giờ còn lại; nhóm "Khác" không tính; set khởi động không tính (BR-06.1, BR-50.1).

#### Scenario: hoi-phuc.trang-thai.gan-du
- **GIVEN** nhóm Ngực tập 3 set cách đây 50 giờ
- **WHEN** app tính độ hồi phục
- **THEN** Ngực "Gần đủ" (≈ 69%) còn 22 giờ

#### Scenario: hoi-phuc.trang-thai.mot-set
- **GIVEN** buổi hôm qua chỉ có 1 set cho nhóm Bụng
- **WHEN** app tính độ hồi phục
- **THEN** Bụng không bị tính là đã tập

### Requirement: Bài gập hông
Bài vùng Lưng dưới (deadlift, rack pull, good morning, duỗi lưng, superman) SHALL tính hồi phục cho Đùi sau + Mông, không cho nhóm Lưng, ở bộ đếm hồi phục, thẻ ngày, thẻ gợi ý, dòng "vì sao gợi ý" và danh sách chọn bài; số set tuần mỗi nhóm cơ vẫn tính theo nhóm cơ của bài (BR-49.1).

#### Scenario: hoi-phuc.gap-hong.lung-san-sang
- **GIVEN** tập lưng 19:00 29/11, tập chân có 3 set Deadlift 14:00 01/12
- **WHEN** app tính lúc 16:05 02/12
- **THEN** Lưng "Sẵn sàng", Đùi sau và Mông còn 46 giờ

### Requirement: Gộp nhóm chân
Phần tóm tắt thẻ Độ hồi phục và dòng "vì sao gợi ý" SHALL gộp Đùi trước, Đùi sau, Đùi trong, Mông, Bắp chân thành một mục "Chân" lấy thời gian của nhóm còn lâu nhất; chỉ có 1 nhóm chân thì giữ tên nhóm; mở thẻ ra vẫn thấy từng nhóm (BR-49.2).

#### Scenario: hoi-phuc.chan.gop
- **GIVEN** Đùi sau còn 46 giờ, Bắp chân còn 22 giờ
- **WHEN** thẻ Độ hồi phục thu gọn
- **THEN** chỉ có mục "Chân 1,9 ngày", không có "Bắp chân 22 giờ" riêng

### Requirement: Thẻ Độ hồi phục
Trang chủ SHALL có thẻ Độ hồi phục thu gọn được, liệt kê nhóm cơ đang hồi phục kèm giờ còn lại, kèm liên kết "Báo đau" (BR-06.7).

#### Scenario: hoi-phuc.the.bao-dau
- **WHEN** người dùng bấm "Báo đau" trong thẻ Độ hồi phục
- **THEN** bảng báo đau mở

### Requirement: Báo cơ chưa phục hồi
Ngày đang mở ở Lịch tập SHALL có hàng "Cơ chưa hồi phục?" với một nút cho mỗi nhóm cơ của ngày: chạm để báo (nhãn "chưa phục hồi · từ X giờ"), chạm lại để bỏ; báo này chỉ là thông tin cho HLV, không đổi bộ đếm hồi phục hay gợi ý tạ, tách khỏi Báo đau; máy HV gửi báo lên máy chủ (`dau@hv`) để HLV thấy nhãn ở hồ sơ học viên (BR-27.11).

#### Scenario: hoi-phuc.bao-co.khong-doi-goi-y
- **WHEN** học viên báo "Ngực" chưa phục hồi
- **THEN** độ hồi phục và gợi ý tạ của Ngực không đổi

#### Scenario: hoi-phuc.bao-co.offline
- **GIVEN** máy HV mất mạng
- **WHEN** học viên báo cơ chưa phục hồi
- **THEN** báo được lưu trong `state.musclePain` và hiện ngay trên máy

#### Scenario: hoi-phuc.bao-co.resync
- **GIVEN** máy HV có báo cơ chưa gửi
- **WHEN** có mạng lại và máy HLV kéo dữ liệu
- **THEN** hồ sơ học viên trên máy HLV có nhãn chưa phục hồi tương ứng

### Requirement: Báo cơ tự hết sau 24 giờ
Mục báo cơ quá 24 giờ SHALL không còn hiển thị ở máy học viên và máy HLV; máy chủ bỏ bản cũ khi có bản mới (BR-27.12).

#### Scenario: hoi-phuc.bao-co.het-han
- **GIVEN** báo cơ lúc 08:00 hôm qua
- **WHEN** app hiện lúc 09:00 hôm nay
- **THEN** nhãn chưa phục hồi không còn
