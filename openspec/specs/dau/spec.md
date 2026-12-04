# dau

## Purpose
Báo đau / chấn thương theo vùng và mức, ảnh hưởng tới buổi tập và gợi ý. Khái niệm: [Đau](/knowledge/domain/dau.md). Con số chờ `kiem-chung-y-khoa`.

## Requirements

### Requirement: Báo đau
App SHALL cho báo đau theo 9 vùng (Vai, Khuỷu tay, Cổ tay, Lưng dưới, Gối, Hông, Cổ, Ngực, Cổ chân) và 3 mức Nhẹ 1–3/10 · Vừa 4–6/10 · Nặng 7–10/10, kèm ghi chú ≤ 80 ký tự; hiện số bài trong giáo án bị ảnh hưởng (theo nhóm cơ và từ khoá tên bài) và cảnh báo dấu hiệu cần đi khám (BR-08.1).

#### Scenario: dau.bao.anh-huong
- **GIVEN** giáo án có 2 bài vai
- **WHEN** người dùng chọn vùng Vai
- **THEN** bảng báo đau ghi có 2 bài bị ảnh hưởng

### Requirement: Báo lại cùng vùng
Báo lại cùng vùng SHALL cập nhật mức/ghi chú, không tạo bản ghi mới; bản ghi đã khỏi > 60 ngày được dọn khi ghi đau mới (BR-08.2).

#### Scenario: dau.bao-lai.cap-nhat
- **GIVEN** đang đau Gối mức Nhẹ
- **WHEN** người dùng báo Gối mức Vừa
- **THEN** chỉ có một bản ghi Gối, mức Vừa

### Requirement: Ảnh hưởng của đau
Đau nhẹ SHALL làm bài liên quan giảm ~20%; đau vừa/nặng bỏ bài liên quan khi bắt đầu buổi (toast số bài bỏ, vẫn thêm lại được); mọi bài của ngày đều bị bỏ thì không cho bắt đầu (BR-08.3).

#### Scenario: dau.anh-huong.bo-bai
- **GIVEN** đau Vai mức Vừa, ngày "Vai" có 5 bài, 3 bài liên quan
- **WHEN** người dùng bắt đầu buổi "Vai"
- **THEN** buổi có 2 bài và toast ghi đã bỏ 3 bài

### Requirement: Banner đau và hết đau
App SHALL hiện banner "Đang đau: …"; đau nặng hoặc kéo dài ≥ 14 ngày thì khuyên đi khám; "Đã hết đau" làm buổi đầu của bài liên quan quay lại ~80% (BR-08.4).

#### Scenario: dau.banner.di-kham
- **GIVEN** đau Lưng dưới mức Nhẹ từ 15 ngày trước
- **WHEN** Trang chủ hiện
- **THEN** banner đau có lời khuyên đi khám
