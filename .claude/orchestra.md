# Orchestra project profile

Every orchestra agent reads this file first. It is the ONLY place for project-specific facts:
the agents and the default stack (`~/.claude/skills/orchestra/references/pwa-stack.md`) are
generic. Write here only what is specific to this project or overrides a default (with the
decision that allows it). The SA fills it in during discovery; the owner approves it.
Đã duyệt: chủ repo, 04/12/2026 ("Duyệt, gộp và đẩy luôn").
Viết tài liệu, chữ giao diện, tên test bằng **tiếng Việt**.

## Project
- name: Giáo Án Địa Ngục (repo `giao-an-dia-nguc`, site https://gym.fiddle.vn)
- what it is / who uses it: sổ tay tập tạ PWA offline cho người tự tập, học viên (HV) và huấn
  luyện viên (HLV); máy HLV quản lý ≤ 8 hồ sơ, đồng bộ với máy HV qua Cloudflare Worker của HLV.
  Xem `knowledge/product/overview.md`, `knowledge/product/kien-truc-hien-tai.md`.
- status: running (từ 10/2026; `CACHE` `gadn-v101`; lịch sử PA-1 … PA-62 ở `knowledge/product/lich-su-pa.md`)

## Stack and hard constraints
Lệch khỏi stack mặc định được chấp nhận theo `knowledge/decisions/0001-giu-kien-truc-mot-file.md`;
quy trình nhánh/phát hành: `knowledge/decisions/0002`, `0007` (bỏ PA, triển khai trực tiếp).
- Không commit trực tiếp vào `main` (hook pre-commit, trừ lúc gộp); nhánh task chỉ ở máy.
- Toàn bộ app là **một file `index.html`** (HTML + CSS + một IIFE `'use strict'`); `sw.js` là
  service worker viết tay. Không Vite/TypeScript/Preact/Tailwind/Dexie, không bước build, không
  thêm dependency chạy trong app. Tìm code theo tên hàm/khối (`grep`), không theo số dòng.
- Dữ liệu: IndexedDB `so-ta` (store `kv`, `photos`) qua lớp `LDB`; localStorage chỉ `gadn-skin`.
- Có backend: `push-server/` (Cloudflare Worker + Durable Object, SQLite; `/s/*` đồng bộ, Web Push).
  Đổi máy chủ phải tương thích app cũ; Worker triển khai trước khi phát hành app.
- **Mỗi lần đổi `index.html` phải tăng `CACHE` trong `sw.js`** (`gadn-vNN`).
- **Tương thích dữ liệu cũ**: đổi định dạng dữ liệu cần bước chuyển trong `loadState` /
  `migrateEx` / `normState` (cờ `migNN`) + test "mở dữ liệu bản cũ"; trường mới luôn tuỳ chọn.
  Playbook: `knowledge/playbooks/chuyen-doi-du-lieu.md`.
- Mọi chuỗi người dùng nhập chèn vào HTML qua `esc()`. Nút dùng `data-act` → bảng `handlers`.
- Giao diện: chỉ biến token của 2 giao diện (`amber`, `gold`), chuyển động dưới
  `:root[data-anim="on"]` — `knowledge/ui/giao-dien.md`.
- Con số tập luyện / dinh dưỡng / chấn thương phải qua agent dự án `kiem-chung-y-khoa` trước khi duyệt.
- **Playwright không viết và không chạy trong môi trường cloud** (container claude.ai/code); chỉ
  local/remote. Trên cloud vẫn chạy `npm run check`, `bash tests/chay.sh`.

## Commands (run from the repo root or a worktree)
| purpose | command |
|---|---|
| install deps | `npm install && npx playwright install chromium` (chỉ cần cho Playwright; bộ nhẹ chạy không cần `node_modules`) |
| typecheck | `npm run check` (`node --check` script chính + `sw.js`; không có TS) |
| unit tests (all) | `bash tests/chay.sh` (16 bước Node, ~1,5 giây, đã chạy xanh 04/12/2026) |
| unit tests, capped workers | `bash tests/chay.sh` (tuần tự, không cần giới hạn) |
| single test file | `node tests/<file>.mjs` (logic thuần) · `npm run test:sw` · `npx playwright test <file>` (giao diện) |
| lint | none |
| e2e | `npx playwright test tests/app/<file>.spec.mjs` theo file liên quan; cả bộ `npm run test:app` chỉ khi chủ repo yêu cầu (unverified ở lần discovery này: không có `node_modules`) |
| e2e ports | 4173 (`PORT` env, `scripts/serve.mjs`); fixture `hub` mở máy chủ test riêng mỗi test (`tests/hub_server.mjs`) |
| build | none (không có bước build) |
| main check (after each merge) | hook post-merge chạy `bash tests/chay.sh` (`git config orchestra.autobuildcmd`); đọc `.autobuild/status.json` |
| deploy | `openspec archive <id>` → `git push origin main` → GitHub Pages "Deploy from a branch" `main` / `(root)` (không chờ duyệt, không ghi mốc) |
| spec validate | `openspec validate --specs --strict` · `openspec validate <id> --strict` (CLI 1.17.0, `/opt/homebrew/bin/openspec`) |
| knowledge validate | `npm run check:okf` |
| local preview | `PORT=<cổng> node scripts/serve.mjs` trong worktree → http://localhost:<cổng>/ (service worker chỉ đăng ký trên https) |

## Artifacts (where each role writes)
| artifact | path | validate |
|---|---|---|
| BR (PO) | `openspec/changes/<id>/proposal.md` (thay phần BR của epic) | `openspec validate <id> --strict` |
| phases / roadmap (PO) | `knowledge/product/ton-dong.md` (tồn đọng VD-xx) + `.orchestra/state.md` | `npm run check:okf` |
| EA (SA) | `openspec/changes/<id>/design.md` (+ `ui.md` khi có giao diện) | `openspec validate <id> --strict` |
| decisions (SA) | `knowledge/decisions/NNNN-<slug>.md` (`docs/adr/` đã lưu trữ) | `npm run check:okf` |
| knowledge base (SA) | `knowledge/` (OKF 0.2) | `npm run check:okf` |
| specs (TL) | `openspec/changes/<id>/specs/<capability>/spec.md` (delta) | `openspec validate <id> --strict` |
| tasks (TL) | `openspec/changes/<id>/tasks.md` | `openspec validate <id> --strict` |
| archive / main specs (SA) | `openspec archive <id>` → `openspec/specs/` (23 capability) | `openspec validate --specs --strict` |

Change id: kebab bắt đầu bằng động từ (`add-…`, `fix-…`, `change-…`, `remove-…`); không dùng `pa-<số>`.
Không cấp mã BR mới: requirement nhận diện bằng capability + mã scenario.

## Ownership
- SA-only paths (devs never edit): `openspec/specs/`, `openspec/config.yaml`, `knowledge/`,
  `.claude/orchestra.md`, `docs/adr/`, `openspec/changes/<id>/{proposal,design,ui}.md`.
- never edit (anyone): `docs/BR.md`, `docs/SA.md`, `docs/epics/`, `docs/VAN-DE-VA-CHIEN-LUOC.md`, `docs/adr/0001-bo-nhanh-moc.md`
  (lưu trữ, chỉ đọc); `exdb-1.bin`, `exdb-2.bin`; `CNAME`.
- secrets / files never to commit: mã HLV `GAH1.*`, thẻ `GAV1.*` thật, `ADMIN_KEY`, secret Cloudflare
  (`HLV_HASH`, `ADMIN_HASH`), `.dev.vars` / `.wrangler/` của `push-server/`, `.claude/settings.local.json`.

## Project agents (`.claude/agents/`) và vai orchestra
Không agent nào trùng tên `orch-*`. `trien-khai-pa`, `duyet-pa` đã xoá (chủ repo 04/12/2026); vai
của chúng do orch-tl/orch-dev và orch-devops đảm nhiệm. Agent còn lại không đẩy nhánh, xem thử cục bộ.
| agent dự án | dùng khi | ghi chú |
|---|---|---|
| `ux-ui` | phân tích ảnh/clip mẫu, thiết kế giao diện, chụp kiểm tra | hỗ trợ SA viết `ui.md`; quy tắc ở `knowledge/ui/giao-dien.md` |
| `kiem-thu` | kiểm độc lập nhánh task / change, tái hiện lỗi chủ repo báo | bổ sung cho orch-qa |
| `may-chu` | sửa/triển khai `push-server/` | dev chuyên máy chủ; `knowledge/playbooks/trien-khai-may-chu.md` |
| `kiem-chung-y-khoa` | đối chiếu số liệu tập luyện/dinh dưỡng/chấn thương | không có vai orchestra tương ứng; gọi trước cổng EA |

## Test conventions
- Tên test (Node `tests/test_*.mjs` hoặc Playwright `tests/app/<nhóm>.spec.mjs`) chứa **mã scenario**
  `<capability>.<hành-vi>.<biến-thể>`; test cũ chỉ có mã BR, giữ nguyên tới khi sửa.
- Ưu tiên test logic thuần bằng Node (hàm trích từ `index.html`, mẫu `tests/test_khoi_dong.mjs`) và
  thêm dòng vào `tests/chay.sh` (tính mã thoát).
- Thay đổi chạm giao diện (`viewHome`, `viewSession`, `viewPlan`, `viewWeek`, `viewBody`, `viewMore`,
  sheet, CSS) cần Playwright cho scenario chính: Chromium khung iPhone 13, đồng hồ giả 21/10/2026 09:00 +07.
- Ghi dữ liệu có đồng bộ → scenario `.offline` và `.resync`; khác vai → scenario theo vai.
- Gỡ/đổi tính năng phải dọn test của tính năng đó trong cùng change (giữ test migration).
- Không đo coverage; không viết test chỉ để phủ dòng.

## Deploy
- how (triển khai trực tiếp, quyết định 0007): task gộp `--no-ff` vào `main` cục bộ → post-merge chạy
  `bash tests/chay.sh` → `openspec validate --all --strict` + `npm run check:okf` xanh → `openspec archive <id>` →
  `git push origin main` ngay → GitHub Pages dựng từ `main` / `(root)` (`.nojekyll`, `robots.txt`, `CNAME gym.fiddle.vn`).
  Quay lui: `git revert -m 1 <commit gộp>`, gộp, kiểm xanh, đẩy.
- playbook: `knowledge/playbooks/phat-hanh.md` (máy chủ: `knowledge/playbooks/trien-khai-may-chu.md`)
- site URL to check: https://gym.fiddle.vn/sw.js (dòng `CACHE` phải là bản mới)
- preconditions: proposal đã được chủ repo duyệt trước khi build (cổng duy nhất); `.autobuild/status.json` ok;
  `CACHE` đã tăng nếu đổi `index.html`; Worker đã triển khai nếu change cần máy chủ mới.
