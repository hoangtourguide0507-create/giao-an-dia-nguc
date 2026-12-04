# Quy trình làm việc với repo này

> Từ 04/12/2026: mỗi thay đổi là một **OpenSpec change** trong `openspec/changes/<id>/`
> (proposal, design, tasks, delta spec), hành vi hiện tại nằm ở `openspec/specs/`, tri thức
> (kiến trúc, dữ liệu, quyết định, playbook) ở `knowledge/` — xem [`docs/README.md`](docs/README.md)
> và hồ sơ dự án [`.claude/orchestra.md`](.claude/orchestra.md). **Cách duyệt theo phương án (PA)
> đã bỏ**: triển khai trực tiếp (`knowledge/decisions/0007-bo-pa-trien-khai-truc-tiep.md`). Tài liệu cũ
> (`docs/BR.md`, `docs/SA.md`, `docs/epics/`, `docs/VAN-DE-VA-CHIEN-LUOC.md`, `docs/adr/0001-bo-nhanh-moc.md`)
> **lưu trữ, chỉ đọc**; PA cũ ánh xạ sang capability ở `knowledge/product/lich-su-pa.md`.

## Thay đổi và cổng duyệt
- Mã change kebab bắt đầu bằng động từ: `add-…`, `fix-…`, `change-…`, `remove-…`. Không dùng mã `pa-<số>`, không cấp mã BR mới; requirement nhận diện bằng capability + mã scenario `<capability>.<hành-vi>.<biến-thể>`.
- **Cổng duy nhất của chủ repo: duyệt proposal** trước khi build. Chưa duyệt thì không viết code. Con số chuyên môn qua agent `kiem-chung-y-khoa`.
- `openspec validate <id> --strict`, `openspec validate --all --strict` và `npm run check:okf` phải xanh.

## Nhánh, gộp, phát hành (triển khai trực tiếp)
- `main` là bản chính thức; GitHub Pages dựng app từ `main` / `(root)` (Deploy from a branch, `CNAME` gym.fiddle.vn).
- **Không commit trực tiếp vào `main`.** Hook `.git/hooks/pre-commit` chặn commit trên `main` (trừ lúc đang merge). Mỗi task là một nhánh/worktree **chỉ ở máy** rẽ từ `main`, gộp bằng `git merge --no-ff`.
- Hook `post-merge` tự chạy `bash tests/chay.sh` sau mỗi lần gộp (kết quả `.autobuild/status.json`). Đỏ thì **không đẩy `main`**; sửa nguyên nhân (không làm yếu test) bằng commit trên nhánh rồi gộp lại.
- Gộp xong và kiểm xanh (`bash tests/chay.sh`, `openspec validate --all --strict`, `npm run check:okf`) → `openspec archive <id>` → **`git push origin main` ngay**, không chờ duyệt thêm. Chỉ `main` được đẩy lên GitHub (hook `pre-push`).
- Quay lui: `git revert -m 1 <commit gộp>` trên nhánh, gộp, kiểm xanh, đẩy `main`. Không `push --force`, không xoá lịch sử.
- Xem thử trên máy: `PORT=<cổng> node scripts/serve.mjs` trong worktree.
- Playbook: `knowledge/playbooks/quy-trinh-change.md`, `knowledge/playbooks/phat-hanh.md`.

## Khi sửa app
- App là một file `index.html` (toàn bộ JS trong một IIFE), `sw.js` là service worker; không bước build (`knowledge/decisions/0001-giu-kien-truc-mot-file.md`).
- Mỗi lần đổi `index.html` thì tăng `CACHE` trong `sw.js` để điện thoại nhận bản mới.
- Dữ liệu cũ phải mở được: đổi định dạng dữ liệu cần bước chuyển trong `loadState` / `migrateEx` / `normState` và test "mở dữ liệu bản cũ".
- Đổi `push-server/` phải tương thích app cũ; Worker triển khai trước khi đẩy `main` cần nó.
- Kiểm tra cú pháp bằng `npm run check` và chạy `bash tests/chay.sh` (nhẹ, vài giây). Test giao diện Playwright chạy riêng, theo file liên quan. Không đo coverage.
- Giao diện, nội dung, tài liệu và tên test viết bằng tiếng Việt.

## Kiểm thử
- `bash tests/chay.sh`: bộ nhẹ, không dùng trình duyệt — cú pháp, service worker, máy chủ (push-server, hub-sync, passkey/ảnh, dedupe) và test logic thuần. **Phải xanh** trước khi gộp và trước khi đẩy `main`.
- Tên test chứa mã scenario `<capability>.<hành-vi>.<biến-thể>` của spec (test cũ giữ mã BR tới khi sửa).
- Playwright **không nằm trong cổng bắt buộc**. `npm run test:app` là bộ giao diện duy nhất, chạy trên Chromium với khung nhìn iPhone 13; khi change đụng giao diện thì chạy file liên quan: `npx playwright test <tên-file>`; cả bộ chỉ chạy khi chủ repo yêu cầu.
- **Playwright chỉ viết hoặc chạy trên local hoặc remote**. **Trong môi trường cloud (container tạm của claude.ai/code) không viết và không chạy Playwright**, dù yêu cầu có nói gì — `tests/app/*.spec.mjs`, `npm run test:app`. Khi đó báo cáo ghi rõ phần Playwright chưa làm. Các kiểm tra nhẹ (`npm run check`, `bash tests/chay.sh`) vẫn chạy được trên cloud. Chi tiết: [README](README.md#quy-tắc-cho-ai-test-playwright).
- **Change gỡ hoặc đổi tính năng phải dọn test trong chính change đó**: xoá test, helper và dữ liệu giả của tính năng đã bỏ (giữ test migration). Điều kiện xong: `grep -rni <tên tính năng> tests/` không còn dòng nào ngoài test migration, và spec liên quan có requirement REMOVED.
- Tính năng mới: ưu tiên test logic thuần bằng Node (thêm vào `tests/chay.sh`); thêm hoặc sửa `tests/app/<nhóm>.spec.mjs` khi làm trên local hoặc remote.

## Agent của dự án (`.claude/agents/`)
- `kiem-chung-y-khoa`: đối chiếu số liệu tập luyện / dinh dưỡng / chấn thương với nguồn chuyên môn trước khi đưa vào app.
- `may-chu`: máy chủ đồng bộ và thông báo trên Cloudflare Worker (`push-server/`).
- `ux-ui`: phân tích ảnh/clip mẫu giao diện, màu sắc, hiệu ứng.
- `kiem-thu`: kiểm tra độc lập một nhánh task / change, tái hiện lỗi chủ repo báo.
- Làm change và phát hành do các vai orchestra đảm nhiệm (TL/dev, devops).
