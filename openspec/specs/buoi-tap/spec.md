# buoi-tap

## Purpose
Một buổi tập từ lúc bắt đầu tới lúc lưu: màn tập, set, chấm độ khó, khởi động, drop set, đổi bài, kết thúc, lưu, mở lại, kcal, màn chúc mừng. Khái niệm: [Buổi tập](/knowledge/domain/buoi-tap.md). Gửi buổi lên máy chủ: spec `sync`.

## Requirements

### Requirement: Bắt đầu buổi
App SHALL bắt đầu buổi theo một ngày tập hoặc Tự chọn bài từ nhiều ngày (tên "Tự chọn · nhóm cơ…"); mỗi bài tạo đủ số set với kg = mức tạ cơ sở và rep = mục tiêu; bài có drop set thêm 3 set drop (trừ tuần deload); bài đang đau mức vừa trở lên bị bỏ (BR-03.1).

#### Scenario: buoi-tap.bat-dau.theo-ngay
- **GIVEN** ngày "Lưng" có 5 bài 3 set, bài đầu mức 40 kg, mục tiêu 10 rep
- **WHEN** người dùng bấm Bắt đầu
- **THEN** buổi có 5 bài, bài đầu 3 set 40 kg × 10

#### Scenario: buoi-tap.bat-dau.offline
- **GIVEN** máy mất mạng
- **WHEN** người dùng bắt đầu và ghi set
- **THEN** buổi chạy bình thường và được lưu trong IndexedDB

### Requirement: Màn tập
Màn tập SHALL hiện tên buổi, đồng hồ thời gian tập, thanh tiến độ set, "còn ~x phút · xong khoảng HH:MM", thanh số bài (✓ bài xong, nền vàng bài đang mở, chạm để nhảy) (BR-03.2).

#### Scenario: buoi-tap.man-tap.nhay-bai
- **WHEN** người dùng chạm số bài 3 trên thanh số bài
- **THEN** bài 3 mở ra

### Requirement: Bài đang mở
Thẻ bài đang mở SHALL có ảnh lớn (ảnh máy đã chụp lật được, hoặc hình minh hoạ 2 tư thế, hoặc nút chụp), tên, nhóm cơ, set×rep, thời gian nghỉ, nút "Hướng dẫn & nhóm cơ", lưu ý form, "Lần trước" (kg × rep, cảm giác), chip gợi ý (↑/↓ Gợi ý x kg kèm lý do: tuần giảm tải, đang đau, vừa hết đau, lần trước có set hỏng), cách chỉnh máy, và ghi chú HLV nếu có (BR-03.3, BR-30.2).

#### Scenario: buoi-tap.bai.lan-truoc
- **GIVEN** lần trước bài làm 40 kg × 10, 10, 9
- **WHEN** bài mở trong màn tập
- **THEN** ô Lần trước ghi 40 kg và các rep 10·10·9

### Requirement: Ghi set
Mỗi set SHALL có nút −/+ theo nấc tạ (kg) hoặc 1 (rep) và ô nhập; bấm ✓ để xong set chỉ khi rep > 0; bỏ ✓ được; xong set thì bắt đầu nghỉ, rung, âm thanh (BR-03.4).

#### Scenario: buoi-tap.set.rep-0
- **GIVEN** set có rep 0
- **WHEN** người dùng bấm ✓
- **THEN** set không được đánh dấu xong

### Requirement: Chấm độ khó
Khi bật (mặc định), app SHALL hiện sau mỗi set chính lựa chọn Dễ (dư ≥ 4 rep) · Vừa (2–3) · Sát (0–1) · Hỏng; bấm lại để bỏ; chọn "Hỏng" báo buổi sau giữ tạ (BR-03.5).

#### Scenario: buoi-tap.cham.hong
- **WHEN** người dùng chấm một set là Hỏng
- **THEN** set lưu `ef: 'f'` và buổi sau gợi ý không tăng tạ bài đó

### Requirement: Set khởi động
Bài bật khởi động SHALL có bậc khởi động: bài đầu tiên của nhóm cơ trong buổi đủ bậc — bài lớn ≥ 40 kg: 50%×10, 70%×5, 85%×2; bài lớn < 40 kg: 50%×10, 75%×5; bài cô lập: 50%×12, 70%×6; các bài sau cùng nhóm cơ: 1 set "làm quen máy" 60%×8; làm tròn theo nấc; tạ quá nhẹ thì 1 set ở nấc thấp hơn hoặc "Nhẹ nhất"; bài không tạ: 1 set chậm ×10–12; bậc tính lại khi đổi kg (BR-03.6).

#### Scenario: buoi-tap.khoi-dong.bai-lon
- **GIVEN** bài lớn đầu tiên nhóm Chân, mức 60 kg, nấc 2,5 kg
- **WHEN** bài mở
- **THEN** bậc khởi động là 30×10, 42,5×5, 50×2

### Requirement: Set khởi động tính vào tổng tạ
Set khởi động / làm quen máy đã bấm SHALL được lưu cùng buổi (kg × rep lúc bấm) và cộng vào tổng tạ (màn chúc mừng, chi tiết buổi với dòng "Khởi động 30×10 · 45×5", Tiến độ · Tổng tạ), tạ đơn tính 2 tay, máy trợ lực không tính; bỏ bấm thì không tính; buổi mở lại mà không bấm lại thì giữ khởi động đã lưu; đồng bộ mang theo khởi động (BR-50.1).

#### Scenario: buoi-tap.khoi-dong.tong-ta
- **GIVEN** buổi có set chính 60×10×3 và khởi động đã bấm 30×10
- **WHEN** buổi được lưu
- **THEN** tổng tạ là 2.100 kg và số set là 3

#### Scenario: buoi-tap.khoi-dong.resync
- **GIVEN** máy HV lưu buổi có khởi động khi mất mạng
- **WHEN** có mạng lại và buổi được gửi, máy HLV kéo về
- **THEN** buổi trên máy HLV có cùng trường khởi động và cùng tổng tạ

### Requirement: Set khởi động không tính là set
Set khởi động SHALL không tính vào số set, set mỗi nhóm cơ, độ hồi phục, kỷ lục, gợi ý tăng tạ, mức tạ đang tập và so sánh sức mạnh từng bài; ô khởi động ghi "tính vào tổng tạ · bấm xong nghỉ 1 phút" (BR-50.1).

#### Scenario: buoi-tap.khoi-dong.khong-ky-luc
- **GIVEN** bài có khởi động 50 kg × 5 vượt 1RM lịch sử trong khi set chính không vượt
- **WHEN** buổi kết thúc
- **THEN** không có KỶ LỤC MỚI và mức đang tập theo set chính

### Requirement: Drop set
"+ Drop set (3 set)" SHALL thêm 3 set 80% · 65% · 50% mức tạ chính × 10 rep (mỗi set nhẹ hơn set trước ít nhất 1 nấc), làm liền không nghỉ; đổi kg set chính thì set drop chưa tập và chưa tự sửa tính lại; set drop đã tập thì không bỏ được (BR-03.7).

#### Scenario: buoi-tap.drop.tinh-lai
- **GIVEN** bài 40 kg có 3 set drop chưa tập
- **WHEN** người dùng đổi kg set chính thành 50
- **THEN** set drop thành 40, 32,5, 25 (làm tròn theo nấc)

### Requirement: Thêm bớt set và ghi chú
App SHALL cho thêm/bớt set chính (xoá set đã tập phải xác nhận) và ghi chú cho từng bài (BR-03.8).

#### Scenario: buoi-tap.set.xoa-da-tap
- **WHEN** người dùng bớt một set đã ✓
- **THEN** app hỏi xác nhận trước khi xoá

### Requirement: Đổi bài khi tập
Khi bài chưa tập set nào, app SHALL cho đổi sang bài cùng ô hoặc bài khác cùng nhóm cơ (không trùng bài đã có trong buổi), có thể "Đặt làm bài chính của ô từ nay" (trừ máy HV); bài mới dùng mức tạ và lịch sử riêng (BR-03.9, BR-35.3).

#### Scenario: buoi-tap.doi-bai.da-tap
- **GIVEN** bài đã có 1 set ✓
- **WHEN** người dùng mở menu bài
- **THEN** không có lựa chọn Đổi bài

### Requirement: Thêm bỏ bài trong buổi
App SHALL cho thêm bài vào buổi từ giáo án và bỏ bài khỏi buổi (có xác nhận, giáo án không đổi) (BR-03.10).

#### Scenario: buoi-tap.bo-bai.giao-an-giu
- **WHEN** người dùng bỏ một bài khỏi buổi và xác nhận
- **THEN** bài vẫn còn trong giáo án

### Requirement: Xong bài
Bài xong hết set SHALL hiện dấu "XONG", tóm tắt set và nút "Sang bài n: …" hoặc "Xong hết · Kết thúc buổi tập"; app không tự chuyển bài (BR-03.11).

#### Scenario: buoi-tap.xong-bai.nut-sang
- **GIVEN** bài 1 vừa xong set cuối, bài 2 chưa tập
- **WHEN** thẻ bài 1 cập nhật
- **THEN** có dấu XONG và nút "Sang bài 2: <tên>", bài 1 vẫn mở

### Requirement: Kết thúc buổi
Bấm kết thúc SHALL: chưa có set nào xong → đề nghị huỷ buổi; còn set chưa ✓ → cảnh báo số set/bài chưa tập với "Tập tiếp" hoặc "Vẫn lưu"; bảng tổng kết có thời gian, số set, tổng tạ theo kg, dự kiến vs thực tế, thời gian trung bình mỗi set, số bài đạt set×rep mục tiêu, so tổng tạ với lần trước cùng buổi, kỷ lục mới (1RM Epley `kg × (1 + rep/30)` vượt lịch sử) kèm dải "KỶ LỤC MỚI" (BR-03.12, BR-42.4).

#### Scenario: buoi-tap.ket-thuc.con-set
- **GIVEN** buổi còn 2 set chưa ✓ ở 1 bài
- **WHEN** người dùng bấm kết thúc
- **THEN** app báo 2 set / 1 bài chưa tập với hai nút Tập tiếp và Vẫn lưu

#### Scenario: buoi-tap.ket-thuc.ky-luc
- **GIVEN** 1RM ước tính cao nhất trước đây của bài là 50 kg
- **WHEN** buổi có set 45 kg × 6 (1RM 54 kg) được kết thúc
- **THEN** tổng kết có dải "KỶ LỤC MỚI"

### Requirement: Lưu buổi
Lưu buổi SHALL chỉ giữ set đã ✓ có rep > 0 (giữ chấm độ khó, đánh dấu drop), bỏ bài không có set, cập nhật mức "đang tập" (trừ buổi deload), đặt ngày bắt đầu chu kỳ ở buổi đầu tiên; toast "Đã lưu buổi tập" có nút Hoàn tác (= mở lại) (BR-03.13).

#### Scenario: buoi-tap.luu.bo-set-chua-xong
- **GIVEN** bài có 2 set ✓ và 1 set chưa ✓
- **WHEN** người dùng chọn Vẫn lưu
- **THEN** buổi lưu đúng 2 set của bài đó

#### Scenario: buoi-tap.luu.offline
- **GIVEN** máy vai HV mất mạng
- **WHEN** học viên lưu buổi
- **THEN** buổi lưu trên máy và trạng thái gửi ghi "Chờ gửi 1 buổi"

#### Scenario: buoi-tap.luu.resync
- **GIVEN** máy vai HV có 1 buổi chờ gửi
- **WHEN** có mạng lại
- **THEN** buổi được gửi lên máy chủ và không gửi lại lần nữa

### Requirement: Mở lại buổi
App SHALL cho mở lại buổi trong ngày hoặc trong 6 giờ sau khi kết thúc: set đã lưu thành set đã ✓, thêm set còn thiếu, tính tiếp drop set, thêm lại bài của ngày chưa tập; thời gian giữa hai lần không tính vào thời lượng; đang có buổi dở thì không mở lại buổi khác; hồ sơ học viên trên máy HLV không mở lại được (BR-03.14, BR-35.2).

#### Scenario: buoi-tap.mo-lai.trong-6-gio
- **GIVEN** buổi kết thúc 2 giờ trước
- **WHEN** người dùng bấm Tập tiếp
- **THEN** buổi mở lại với các set đã lưu ở trạng thái ✓

### Requirement: Huỷ buổi
Huỷ buổi SHALL hỏi xác nhận và không lưu gì (BR-03.15).

#### Scenario: buoi-tap.huy.khong-luu
- **WHEN** người dùng huỷ buổi và xác nhận
- **THEN** không có buổi mới trong lịch sử

### Requirement: Giữ màn hình sáng
App SHALL giữ màn hình sáng khi đang tập bằng Wake Lock nếu trình duyệt hỗ trợ (BR-03.16).

#### Scenario: buoi-tap.wake-lock.ho-tro
- **GIVEN** trình duyệt có `navigator.wakeLock`
- **WHEN** buổi tập bắt đầu
- **THEN** app xin wake lock màn hình

### Requirement: Bài đã xoá khỏi giáo án
Bài đã xoá khỏi giáo án nhưng còn trong buổi đang/đã tập SHALL vẫn hiển thị bằng bản lưu tạm (không có nút hướng dẫn, không gợi ý) (BR-03.17).

#### Scenario: buoi-tap.bai-da-xoa.van-hien
- **GIVEN** buổi cũ có bài đã bị xoá khỏi giáo án
- **WHEN** người dùng xem buổi đó
- **THEN** bài hiện theo tên và set đã lưu, không có nút hướng dẫn

### Requirement: Tự chỉnh set sau mỗi set
Khi bấm ✓ một set làm việc (không phải drop), các set làm việc chưa tập còn lại của bài SHALL nhận kg bằng set vừa xong và rep = nhỏ hơn giữa rep đang đặt và rep vừa làm (chỉ giảm); không tự giảm tạ khi dưới rep tối thiểu; set đã tự sửa tay và set đã tập giữ nguyên; bỏ ✓ không hoàn lại; drop set tính lại theo kg mới; toast "Set 2–3 chỉnh theo set 1 · 42,5 kg × 8"; giáo án không đổi tới khi kết thúc buổi (BR-36.1, BR-36.2, BR-36.3).

#### Scenario: buoi-tap.tu-chinh.ap-dung
- **GIVEN** 3 set đặt 40 kg × 10
- **WHEN** người dùng sửa set 1 thành 42,5 kg, làm 8 rep và bấm ✓
- **THEN** set 2–3 thành 42,5 kg × 8 và có toast "Set 2–3 chỉnh theo set 1 · 42,5 kg × 8"

#### Scenario: buoi-tap.tu-chinh.giu-sua-tay
- **GIVEN** set 3 đã được sửa tay thành 35 kg
- **WHEN** người dùng ✓ set 1 ở 42,5 kg
- **THEN** set 3 vẫn 35 kg

### Requirement: Kcal vận động
Mỗi buổi đã kết thúc SHALL có kcal vận động ước tính = (MET − 1) × cân nặng gần ngày tập nhất × thời gian buổi (trừ tạm dừng); MET theo buổi (2024 Adult Compendium): set bài chân nhiều khớp 5,0, set khác 3,5, trung bình theo số set; ≥ 50% set chấm Sát/Hỏng +1; ≤ 70 giây mỗi set (gồm nghỉ) tính như circuit 5,8; tối đa 6,0; buổi dài bất thường chỉ tính tối đa 6 phút/set + 10 phút và ghi rõ; chưa có cân nặng thì nhắc nhập ở tab Cơ thể (BR-41.1, BR-41.2).

#### Scenario: buoi-tap.kcal.uoc-tinh
- **GIVEN** cân nặng 70 kg, buổi 60 phút toàn set thân trên (MET 3,5)
- **WHEN** app tính kcal
- **THEN** kcal = (3,5 − 1) × 70 × 1 = 175

#### Scenario: buoi-tap.kcal.chua-can-nang
- **GIVEN** chưa có lần đo cân nặng
- **WHEN** chi tiết buổi hiện
- **THEN** thay cho kcal là lời nhắc nhập cân nặng ở tab Cơ thể

### Requirement: Kcal từ đồng hồ
Chi tiết buổi SHALL cho nhập kcal từ đồng hồ (tuỳ chọn); có số này thì dùng thay ước tính và ghi "số từ đồng hồ"; để trống thì quay lại ước tính; HLV trên hồ sơ học viên chỉ xem; kcal hiện ở màn kết thúc, chi tiết buổi (có mục Cách tính kcal) và tổng tuần/tháng ở Tiến độ; buổi học viên trên máy HLV tính bằng cân nặng học viên đã đồng bộ; kcal đồng hồ đi kèm buổi khi gửi, sửa sau khi đã gửi thì chưa tự gửi lại (BR-41.3, BR-41.4, BR-41.5).

#### Scenario: buoi-tap.kcal.dong-ho
- **WHEN** người dùng nhập 320 vào ô kcal đồng hồ
- **THEN** chi tiết buổi ghi 320 kcal "số từ đồng hồ"

### Requirement: Màn chúc mừng kết thúc buổi
Bấm Lưu buổi tập SHALL hiện bảng "Hoàn thành buổi tập": tên ngày tập; kcal vận động là điểm nhấn (số lớn, ngọn lửa, đếm từ 0 lên, đốm lửa bay) kèm dòng cách ước tính; tổng kg tạ đã nâng (đếm lên, "tạ đơn tính 2 tay", "gồm set khởi động"); set, bài, phút; kỷ lục mới nếu có; nút Xong; âm thanh và rung khi hiện (BR-42.1, BR-50.1).

#### Scenario: buoi-tap.chuc-mung.hien
- **GIVEN** có cân nặng 70 kg, hiệu ứng bật
- **WHEN** người dùng bấm Lưu buổi tập
- **THEN** bảng "Hoàn thành buổi tập" hiện kcal là số lớn đếm từ 0 lên, tổng kg tạ, set, bài, phút và nút Xong

### Requirement: Màn chúc mừng khi thiếu số liệu hoặc giảm chuyển động
Bảng Hoàn thành SHALL dùng tổng kg tạ làm số lớn kèm nhắc nhập cân nặng khi chưa có cân nặng, dùng kcal đồng hồ nếu có, và khi tắt hiệu ứng hoặc bật Giảm chuyển động thì hiện số ngay, không chuyển động, không đốm lửa (BR-42.2, BR-42.3).

#### Scenario: buoi-tap.chuc-mung.giam-chuyen-dong
- **GIVEN** hệ điều hành bật Giảm chuyển động
- **WHEN** người dùng lưu buổi
- **THEN** bảng Hoàn thành hiện số cuối cùng ngay, không có đốm lửa

#### Scenario: buoi-tap.chuc-mung.chua-can-nang
- **GIVEN** chưa có cân nặng
- **WHEN** người dùng lưu buổi
- **THEN** số lớn là tổng kg tạ kèm nhắc nhập cân nặng
