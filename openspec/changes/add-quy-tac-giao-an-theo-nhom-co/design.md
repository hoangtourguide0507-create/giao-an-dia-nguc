# Design

## Context

- `muscle` (13 nhóm lớn, `MUSCLES`) là nhóm cơ chính của bài; bài thay thế nằm trong `ex.alts` và được tìm theo ô bài (`slotOf`, `ex.slot`).
- Cảnh báo cân vùng cơ nằm ở `dayBalance` (cap/stack/dup, tối đa 2 cảnh báo mỗi ngày, ẩn bằng `balAck`/`balSig`); kiểm tra tuần ở `neglected`/`suggestFor`. Không đụng các hàm này.
- Gửi giáo án: `hubPlanSoon` (hẹn 1,5 giây) → `hubPushPlans`, duyệt `planTargets(sy)` từng học viên, gửi `plan@hlv`, ghi `sy.planH[hvId]`.
- Việc cần làm của Phòng HLV có sẵn (`todo` trong khối Phòng HLV).

## Căn cứ y khoa và độ tin cậy (agent `kiem-chung-y-khoa`, tra mạng 04/12/2026)

Phần lớn nguồn bị chặn nên chỉ một bài mở được toàn văn; **mọi ngưỡng dưới đây là suy luận, độ tin cậy thấp–trung bình, ghi "gợi ý của app" trong lời nhắc**.

| Nội dung | Kết luận | Nguồn đã mở / chưa mở |
|---|---|---|
| Số bài mỗi buổi | Không có khuyến nghị trực tiếp của ACSM/NSCA; nhắc khi < 3 hoặc > 8 là suy từ set mỗi nhóm cơ mỗi buổi | strongerbyscience.com/volume (mở một phần); ACSM 2026 chưa mở được |
| Hai bài cùng nhóm cơ chính | Không có nguồn nào nói nên tránh; chỉ nhắc khi ≥ 4 bài | Baz-Valle 2022 (PMC8884877, mở được); Kassiano 2022, Zabaleta-Korta 2021 chưa mở được |
| Khối lượng tuần | 1 bài × 3 set × 2 ngày = 6 set/tuần, mức "thấp" (< 12) theo Baz-Valle | PMC8884877 (mở được) |
| Bài thay thế cùng nhóm cơ chính | Hợp lý, nên cùng hồ sơ lực cản | chưa có nguồn trực tiếp |

Vì vậy bản nháp đầu "5–6 bài" và "không 2 bài cùng nhóm cơ chính" **không được đưa vào**; lý do ghi ở trang Căn cứ. Chủ repo có thể đổi ngưỡng bằng cách sửa hằng số `RULE_MIN`, `RULE_MAX`, `RULE_SAME` mà không đổi cấu trúc.

## Goals / Non-Goals

**Goals:** gợi ý mềm theo ngày; bài thay thế cùng nhóm cơ chính; HLV được nhắc đúng một lần và vẫn gửi được.
**Non-Goals:** chặn lưu hay chặn gửi, nhắc tổng set tuần, thông báo đẩy.

## Decisions

1. **Hàm thuần `planRules(day, days)`** (cạnh `dayBalance`, không đụng nó) trả danh sách `{ kind: 'it'|'nhieu'|'don-nhom', dayId, muscle? }`. Số bài = `day.exercises.length` (không đếm `alts`); `it` khi 1 ≤ n < `RULE_MIN` (3); `nhieu` khi n > `RULE_MAX` (8); `don-nhom` khi có nhóm `muscle` với số bài ≥ `RULE_SAME` (4). `planLocked()` thì không hiển thị.
2. **Chữ ký** `ruleSig(days)` = các chuỗi `dayId:kind[:muscle]` sắp tăng nối bằng `|`. `settings.ruleSeen: string[]` (tối đa 20 chữ ký cuối, theo hồ sơ, không nằm trong gói đồng bộ) lưu các chữ ký đã báo; thiếu = rỗng. "Bộ gợi ý đã báo" nghĩa là chữ ký hiện tại có trong `ruleSeen`.
3. **Giữ bản gửi**: trong `hubPushPlans`, sau khi tính `plan` và khoá `h`, nếu `ruleSig(st.days)` khác rỗng, chưa có trong `st.settings.ruleSeen` và không phải `quiet` thì: không gửi, đặt `ui.ruleAsk = { hvId, pid }`, ghi `sy.planHold[hvId] = h`, thêm chữ ký vào `ruleSeen` của hồ sơ đó (qua cách ghi hồ sơ không đang mở giống `planDiff`), mở hộp nhắc. Trạng thái gửi ghi "Chưa gửi · có điều cần xem" kèm nút Gửi ngay. Lần `hubPushPlans` kế tiếp thấy chữ ký đã báo nên gửi bình thường (đúng yêu cầu: "đã nhận cảnh báo mà vẫn gửi thì chấp nhận"). Chọn **Vẫn gửi** gọi `hubPushPlans` ngay.
4. **Chế độ `quiet`** (gửi lần đầu khi chuyển học viên) không bị giữ; giáo án đó đi vào mục nhắc đã gửi (quyết định 5).
5. **Giáo án đã gửi mà sai luật**: khi dựng Việc cần làm, mỗi học viên có chữ ký khác rỗng và chưa có trong `ruleSeen` thêm một mục "Giáo án của <tên> có N điều cần xem"; chạm mở hồ sơ học viên và thêm chữ ký vào `ruleSeen` (báo một lần). Không giữ gì lại.
6. **Hiển thị**: một chip "Gợi ý" trên đầu ngày (tách khỏi bộ đếm cảnh báo cân vùng cơ, không chung giới hạn 2), bấm mở lời nhắc có chữ "gợi ý của app"; lời nhắc nói rõ "không phải khuyến nghị chính thức".
7. **Bài thay thế**: bộ chọn bài thay thế lọc thư viện theo `muscle` của bài chính, thứ tự: cùng `zone` và cùng kiểu động tác → cùng `zone` → cùng nhóm. Khác nhóm vẫn lưu, hiện toast nhắc. Đổi bài khi tập (chính ↔ thay thế) và "Làm chính" không đổi.
8. **Cache**: `sw.js` tăng `CACHE`. Không đổi `push-server/`.

## Risks / Trade-offs

- Giữ bản gửi có thể làm học viên nhận giáo án chậm nếu HLV không mở hộp nhắc: giảm nhẹ bằng nút Gửi ngay, trạng thái "Chưa gửi" thấy được, và lần lưu kế tiếp tự gửi.
- Ngưỡng 3 / 8 / 4 thiếu nguồn trực tiếp: giữ thành hằng số, lời nhắc nhẹ, dễ chỉnh.
- Chữ ký chỉ gồm ngày, loại và nhóm: sửa nhỏ không đổi chữ ký nên không nhắc lại, đúng ý "báo một lần".
