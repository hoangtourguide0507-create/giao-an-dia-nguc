# Quy trình làm việc với repo này

> Từ 04/12/2026: mỗi thay đổi là một **OpenSpec change** trong `openspec/changes/<id>/`
> (proposal = BR, design = SA/EA, tasks), hành vi hiện tại nằm ở `openspec/specs/`, tri thức
> (kiến trúc, dữ liệu, quyết định, playbook) ở `knowledge/` — xem [`docs/README.md`](docs/README.md)
> và hồ sơ dự án [`.claude/orchestra.md`](.claude/orchestra.md). `docs/BR.md`, `docs/SA.md`,
> `docs/epics/`, `docs/VAN-DE-VA-CHIEN-LUOC.md` đã **lưu trữ, chỉ đọc**.

## Thay đổi và cổng duyệt
- Mỗi yêu cầu = một change, mã `pa-<số>-<động-từ>-<tên>` (số PA tiếp từ 63, ví dụ
  `pa-63-add-ghi-chu-buoi`); sửa lỗi / việc nền ngoài PA: `fix-<tên>`, `setup-<tên>`. Mã BR mới tiếp từ BR-51.
- Cổng của chủ repo: duyệt proposal (BR) → duyệt design/ui (EA) → duyệt tasks (plan) → **"Duyệt PA-x"** (deploy).
  Chưa qua cổng thì không viết code. Con số chuyên môn qua agent `kiem-chung-y-khoa` trước cổng EA.
- `openspec validate <id> --strict`, `openspec validate --specs --strict` và `npm run check:okf` phải xanh trước mỗi cổng.
- Change xong: `openspec archive <id>` (delta gộp vào `openspec/specs/`), cập nhật `knowledge/` và `knowledge/log.md`.

## Nhánh, gộp, phát hành
- `main` là bản chính thức; GitHub Pages dựng app từ `main` / `(root)` (Deploy from a branch, `CNAME` gym.fiddle.vn).
- **Không commit trực tiếp vào `main`.** Hook `.git/hooks/pre-commit` chặn commit trên `main` (trừ lúc đang merge). Mỗi task là một nhánh/worktree **chỉ ở máy** rẽ từ `main`, gộp bằng `git merge --no-ff`.
- **Chỉ `main` được đẩy lên GitHub** (hook `pre-push` chặn nhánh khác). Xem thử trên máy: `PORT=<cổng> node scripts/serve.mjs` trong worktree.
- Hook `post-merge` tự chạy `bash tests/chay.sh` sau mỗi lần gộp (kết quả `.autobuild/status.json`). Đỏ thì **không đẩy `main`**; sửa nguyên nhân (không làm yếu test) bằng commit trên nhánh rồi gộp lại.
- Nhánh task của một change gộp vào `main` **cục bộ** khi review/QA xong (không chờ duyệt); `main` chỉ được **đẩy lên GitHub (phát hành)** khi chủ repo nhắn "Duyệt PA-x" (cổng deploy). Change không được duyệt thì `git revert -m 1 <merge>` trước lần đẩy kế tiếp (`knowledge/decisions/0006-gop-cuc-bo-duyet-de-day.md`). Việc khác (tài liệu, sửa lỗi ngoài PA) gộp không cần lệnh duyệt nhưng vẫn qua `bash tests/chay.sh` và chỉ lên GitHub cùng lần đẩy `main` kế tiếp.
- Mốc duyệt: mỗi lần duyệt và phát hành, thêm một dòng vào bảng trong [`docs/adr/0001-bo-nhanh-moc.md`](docs/adr/0001-bo-nhanh-moc.md) với SHA của `main`.
- "Duyệt lại vX": tra SHA của `vX` trong bảng ADR, đưa cây file của `main` về đúng cây file của SHA đó bằng một commit mới (không `push --force`, không xoá lịch sử), tăng `CACHE` trong `sw.js`, rồi thêm dòng mốc mới.
- Playbook: `knowledge/playbooks/quy-trinh-change.md`, `knowledge/playbooks/phat-hanh.md`.

## Khi sửa app
- App là một file `index.html` (toàn bộ JS trong một IIFE), `sw.js` là service worker; không bước build (`knowledge/decisions/0001-giu-kien-truc-mot-file.md`).
- Mỗi lần đổi `index.html` thì tăng `CACHE` trong `sw.js` để điện thoại nhận bản mới.
- Dữ liệu cũ phải mở được: đổi định dạng dữ liệu cần bước chuyển trong `loadState` / `migrateEx` / `normState` và test "mở dữ liệu bản cũ".
- Đổi `push-server/` phải tương thích app cũ; Worker triển khai trước khi phát hành app.
- Kiểm tra cú pháp bằng `npm run check` và chạy `bash tests/chay.sh` (nhẹ, vài giây). Test giao diện Playwright chạy riêng, theo file liên quan. Không đo coverage.
- Giao diện, nội dung, tài liệu và tên test viết bằng tiếng Việt.

## Kiểm thử
- `bash tests/chay.sh`: bộ nhẹ, không dùng trình duyệt — cú pháp, service worker, máy chủ (push-server, hub-sync, passkey/ảnh, dedupe) và test logic thuần BR-39…BR-50. **Phải xanh** trước khi gộp và trước khi đẩy `main`.
- Tên test chứa mã scenario `<capability>.<hành-vi>.<biến-thể>` của spec (test cũ giữ mã BR tới khi sửa).
- Playwright **không nằm trong cổng bắt buộc**. `npm run test:app` là bộ giao diện duy nhất, chạy trên Chromium với khung nhìn iPhone 13; khi change đụng giao diện thì chạy file liên quan: `npx playwright test <tên-file>`; cả bộ chỉ chạy khi chủ repo yêu cầu.
- **Playwright chỉ viết hoặc chạy trên local hoặc remote**. **Trong môi trường cloud (container tạm của claude.ai/code) không viết và không chạy Playwright**, dù yêu cầu có nói gì — `tests/app/*.spec.mjs`, `npm run test:app`. Khi đó báo cáo ghi rõ phần Playwright chưa làm. Các kiểm tra nhẹ (`npm run check`, `bash tests/chay.sh`) vẫn chạy được trên cloud. Chi tiết: [README](README.md#quy-tắc-cho-ai-test-playwright).
- **Change gỡ hoặc đổi tính năng phải dọn test trong chính change đó**: xoá test, helper và dữ liệu giả của tính năng đã bỏ (giữ test migration). Điều kiện xong: `grep -rni <tên tính năng> tests/` không còn dòng nào ngoài test migration, và spec liên quan có requirement REMOVED.
- Tính năng mới: ưu tiên test logic thuần bằng Node (thêm vào `tests/chay.sh`); thêm hoặc sửa `tests/app/<nhóm>.spec.mjs` khi làm trên local hoặc remote.

## Agent của dự án (`.claude/agents/`)
- `kiem-chung-y-khoa`: đối chiếu số liệu tập luyện / dinh dưỡng / chấn thương với nguồn chuyên môn trước khi đưa vào app.
- `may-chu`: máy chủ đồng bộ và thông báo trên Cloudflare Worker (`push-server/`).
- `ux-ui`: phân tích ảnh/clip mẫu giao diện, màu sắc, hiệu ứng.
- `kiem-thu`: kiểm tra độc lập một nhánh task / change trước khi duyệt, tái hiện lỗi chủ repo báo.
- Làm change và phát hành do các vai orchestra đảm nhiệm (TL/dev, devops); agent `trien-khai-pa`, `duyet-pa` đã xoá (04/12/2026).
