## REMOVED Requirements

### Requirement: Lộ trình trong form bài
**Reason**: Lộ trình giả định tuần nào cũng lên tạ; app chuyển sang tăng theo rep.
**Migration**: Mục tiêu kg vẫn nhập và lưu như cũ.

## ADDED Requirements

### Requirement: Khoảng rep trong form bài
Form bài SHALL luôn có Rep mục tiêu, Rep tối thiểu và Rep tối đa (mặc định 10, 8, 12); rep tối đa lưu không nhỏ hơn rep mục tiêu; app dùng khoảng tối thiểu–tối đa để gợi ý lên tạ.

#### Scenario: giao-an.rep.toi-da-luon-hien
- **WHEN** người dùng mở form sửa bài
- **THEN** form có ô Rep tối đa
