# Giáo Án Địa Ngục

Ứng dụng ghi mức tạ, lộ trình tăng tạ theo tuần, gợi ý nhóm cơ theo độ hồi phục, nhiều người tập trên một máy (chế độ huấn luyện viên), đồng bộ HLV ⇄ học viên bằng mã QR / tin nhắn, chạy offline trên điện thoại.

- Thư mục gốc: app (GitHub Pages dựng từ `main`). Toàn bộ app nằm trong `index.html`, `sw.js` là service worker.
- Dữ liệu tập luyện lưu trên điện thoại của người dùng, không lưu trong repo này.
- Tài liệu: [`docs/README.md`](docs/README.md) — quy trình làm việc (OpenSpec change), hành vi hiện tại ở [`openspec/specs/`](openspec/specs/), kho tri thức [`knowledge/`](knowledge/index.md) (kiến trúc, dữ liệu, quyết định, tồn đọng). `docs/BR.md`, `docs/SA.md`, `docs/epics/` đã lưu trữ.

## Chạy test

```bash
npm install
npx playwright install chromium
npm test
```

Bộ nhẹ (cú pháp, service worker, máy chủ đồng bộ và thông báo `push-server/`, không cần trình duyệt): `bash tests/chay.sh`. Chi tiết: [docs/README.md](docs/README.md).

### Quy tắc cho AI: test Playwright

- AI chỉ **viết hoặc chạy** test Playwright (`tests/app/*.spec.mjs`, `npm run test:app`) khi phiên đang chạy trên **môi trường local** (máy của chủ repo) hoặc **remote** (phiên chạy trên máy chủ, có thể tương tác qua điện thoại).
- Trong **môi trường cloud** (container tạm của claude.ai/code), AI **không viết và không chạy** test Playwright, dù yêu cầu có nói gì. Báo cáo ghi rõ phần này chưa làm, để chủ repo làm trên local hoặc remote.
- Quy tắc chỉ áp dụng cho Playwright. Các kiểm tra nhẹ như `npm run check` và `npm run test:sw` vẫn chạy được trên cloud.
- Khi một yêu cầu cần test Playwright mà phiên đang ở cloud, AI ghi rõ điều đó ở đầu báo cáo, không tự thêm file test nào.
