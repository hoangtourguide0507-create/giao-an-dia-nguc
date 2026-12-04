# Design

## Context

- Màn chờ của HV: `waitPlanHtml` (dùng ở `onboarding` và Lịch tập khi `!state.days.length && planLocked()`).
- Đường HV → HLV có sẵn: `hubCall('/s/ghi', { hv, recs })`; mẫu bản ghi một chiều và tách lỗi riêng là `dau@hv` (`hubPainPush`, id cố định `dau`, máy chủ từ chối HLV gửi). HLV nhận qua `/s/doi` và xử lý từng loại trong vòng kéo (chỗ gọi `hubApplyPain`).
- Thông báo: `ghi()` trong `push-server/src/sync.js` gọi `ctx.notify('hlv', ev)` cho `buoi:*` và `CT_KINDS` do HV gửi; công tắc phía máy HLV là `settings.nSync` (nhãn "Học viên tập xong").

## Goals / Non-Goals

**Goals:** HV nhắc được HLV một cách nhẹ, có giới hạn tần suất; HLV thấy ở thông báo và Việc cần làm; chạy offline-first.
**Non-Goals:** lời nhắn tuỳ ý, nhắc tự động, kênh ngoài app.

## Decisions

1. **Bản ghi `xin@hv`** đúng mẫu `dau@hv`: `{ k: 'xin@hv', id: 'xin', t: Date.now(), vai: 'hv', d: '{}' }`. Máy chủ: thêm vào danh sách loại hợp lệ, `k === 'xin@hv' && (H || id !== 'xin')` → 403 "Bản ghi này thuộc phía khác". Không đưa vào `CT_KINDS` (không phải dữ liệu cơ thể, không cần `ctNeed` hay backfill).
2. **Thông báo**: trong `ghi()`, bản ghi `xin@hv` mới thật (qua kiểm `cur.t` / trùng đúng bản) và `cur` trước đó không có hoặc cũ hơn 12 giờ thì `ctx.notify('hlv', ev)`; trong khoảng 12 giờ vẫn ghi bản ghi nhưng bỏ `ev`. `ev` do app HV dựng: `{ title: '<tên> đang chờ giáo án', body: 'Mở app để gửi giáo án', tag: 'xin' }`.
3. **App HV**: `hubAskPlan()` (cạnh `hubPainPush`) kiểm `settings.askAt` (trong 12 giờ thì bỏ), đặt `askAt = now`, gửi `xin@hv`; thất bại hoặc offline thì đặt `askPending` và `hubAskRetry` chạy ở lượt đồng bộ/online kế tiếp, xoá `askPending` khi gửi được. `waitPlanHtml` thêm nút `data-act="ask-plan"` chỉ khi `hubRole() === 'hv'`; nút không nằm trong `PLAN_ACTS` nên không bị chặn bởi khoá giáo án. Nút ghi "Đã nhắc HLV lúc hh:mm" / "Sẽ gửi khi có mạng".
4. **App HLV**: vòng kéo `/s/doi` nhận `xin@hv` → `hubApplyAsk(pid, rec)` đặt `st.planAsk = { t: rec.t }` cho hồ sơ học viên (ghi qua `profState`/`LDB.put` như `hubApplyPain` với hồ sơ không đang mở). Việc cần làm thêm mục khi `planAsk` tồn tại và giáo án của học viên không có ngày nào hoặc `sy.planAt[hvId] < planAsk.t`; hết mục khi gửi giáo án có ngày tập sau thời điểm nhắc.
5. **Offline/máy mới**: lời nhắc không đi `backfill` và không gửi lại khi nối máy mới; chỉ `askPending` còn dở mới gửi.
6. **Triển khai**: Worker trước, rồi đẩy `main`. App mới gặp Worker cũ nhận 400 "Loại bản ghi không hợp lệ" thì giữ `askPending` im lặng. App cũ không có nút nên không bị ảnh hưởng.
7. **Cache**: `sw.js` tăng `CACHE`.

## Risks / Trade-offs

- Bấm liên tục: giới hạn 12 giờ ở cả HV và máy chủ.
- HLV tắt thông báo hoặc chưa cho phép Web Push vẫn thấy mục Việc cần làm khi mở app.
- Worker cũ chưa triển khai: lời nhắc chờ, không mất; nút vẫn ghi "Sẽ gửi khi có mạng", có thể gây hiểu nhầm nhẹ; chấp nhận vì Worker được triển khai trước.
