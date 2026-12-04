## ADDED Requirements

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

## MODIFIED Requirements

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
