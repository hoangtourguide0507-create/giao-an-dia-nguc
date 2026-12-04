# Tài liệu & quy trình làm việc — Giáo Án Địa Ngục

Áp dụng **từ 04/12/2026** (change `setup-openspec-okf`). Quy trình cũ (epic theo ngày, `BR.md` /
`SA.md` phản ánh `main`, nhánh `pa-*` đẩy lên GitHub, xem thử raw.githack) đã thay thế; các file
cũ giữ lại để tra, **chỉ đọc**. Quy tắc nhánh, gộp, kiểm thử: [`CLAUDE.md`](../CLAUDE.md).

## 1. Bản đồ tài liệu

| Nơi | Nội dung | Ai cập nhật, khi nào |
|---|---|---|
| [`openspec/specs/`](../openspec/specs/) | **Hành vi hiện tại** của app trên `main`: 23 capability, requirement (ghi mã `BR-xx.y` gốc) + scenario có mã `<capability>.<hành-vi>.<biến-thể>` | Chỉ thay qua archive một change (`openspec archive <id>`) |
| [`openspec/changes/<id>/`](../openspec/changes/) | Một thay đổi đang làm: `proposal.md` (BR), `design.md` + `ui.md` (SA/EA), `tasks.md`, delta `specs/` | Trong suốt change; xong thì vào `archive/` |
| [`openspec/config.yaml`](../openspec/config.yaml) | Bối cảnh và luật viết artifact cho dự án | SA |
| [`knowledge/`](../knowledge/index.md) | Kho tri thức OKF: sản phẩm, kiến trúc hiện tại, tồn đọng (VD-xx), khái niệm, dữ liệu, quyết định, giao diện, playbook | SA, cập nhật tại chỗ; lịch sử ở `knowledge/log.md` |
| [`adr/0001-bo-nhanh-moc.md`](adr/0001-bo-nhanh-moc.md) | Bảng mốc duyệt `vN` (SHA của `main`) | Mỗi lần duyệt + phát hành |
| [`.claude/orchestra.md`](../.claude/orchestra.md) | Hồ sơ dự án: lệnh, ràng buộc, nơi ghi artifact, deploy | SA, chủ repo duyệt |
| `BR.md`, `SA.md`, `epics/`, `VAN-DE-VA-CHIEN-LUOC.md` | **Lưu trữ** (tới PA-62 / v47) | Không sửa |

## 2. Quy trình cho mỗi yêu cầu

```
 Yêu cầu của anh
      │
 1. Proposal ── openspec/changes/pa-<số>-<tên>/proposal.md: vì sao, thay đổi gì, wireframe,
      │          ảnh hưởng (capability, dữ liệu cũ, offline, vai), ngoài phạm vi, mã BR-51…
      │  ✋ anh duyệt BR
 2. Design   ── design.md (+ ui.md), delta spec; số liệu chuyên môn qua kiem-chung-y-khoa
      │  ✋ anh duyệt EA
 3. Tasks    ── tasks.md (scenario, file, lệnh test, điều kiện xong); validate --strict
      │  ✋ anh duyệt plan → tài liệu change commit lên main
 4. Test → code ── mỗi task một nhánh cục bộ; test đỏ trước (tên chứa mã scenario), code tới xanh;
      │             bash tests/chay.sh xanh; gộp --no-ff vào main CỤC BỘ, không chờ duyệt
      │             (hook tự chạy chay.sh; chưa đẩy GitHub)
 5. Xem thử  ── trên máy: PORT=<cổng> node scripts/serve.mjs
      │  ✋ "Duyệt PA-x" (chỉ chặn việc đẩy main lên GitHub)
 6. Phát hành ── push main → GitHub Pages; dòng mốc vN trong ADR 0001; openspec archive <id>
```

Chi tiết: [`knowledge/playbooks/quy-trinh-change.md`](../knowledge/playbooks/quy-trinh-change.md),
[`knowledge/playbooks/phat-hanh.md`](../knowledge/playbooks/phat-hanh.md).

- Mã change giữ số PA: `pa-63-…`, `pa-64-…` để "Duyệt PA-x" vẫn chỉ đúng một change.
- Sửa lỗi nhỏ: change `fix-<tên>` chỉ cần `tasks.md` (thêm delta spec nếu thiếu scenario); vẫn chờ duyệt trước khi phát hành.
- Phát hiện lúc code rằng spec đã duyệt không làm được: dừng, sửa change, xin duyệt lại.

## 3. Quy tắc kiểm thử

```bash
bash tests/chay.sh                 # cổng bắt buộc, chỉ Node, vài giây
npm run check                      # cú pháp index.html + sw.js
npm run test:sw                    # service worker
npx playwright test <tên-file>     # giao diện, theo file liên quan (cần npm install + npx playwright install chromium)
openspec validate --specs --strict # main specs
npm run check:okf                  # knowledge/
```

Một test chỉ giữ lại khi: đi theo đường người dùng thật hoặc gọi hàm thuần với dữ liệu nghiệp vụ
có nghĩa; có khẳng định về kết quả người dùng thấy hoặc dữ liệu được lưu; không bật nút đang khoá
hay gọi hàm mà giao diện không cho tới; không viết chỉ để phủ dòng; lỗi đã biết viết `test.fixme`
kèm mã `VD-xx` (danh sách ở [`knowledge/product/ton-dong.md`](../knowledge/product/ton-dong.md)).
Playwright không viết/chạy trên cloud (xem [README](../README.md#quy-tắc-cho-ai-test-playwright)).

## 4. Danh sách kiểm tra khi xong một change (Definition of Done)

- [ ] Proposal, design, tasks đã qua cổng của anh trước khi code.
- [ ] Test mới từng đỏ, giờ xanh; tên test chứa mã scenario; `bash tests/chay.sh` và Playwright liên quan xanh.
- [ ] `openspec validate <id> --strict`, `openspec validate --specs --strict`, `npm run check:okf` xanh.
- [ ] `CACHE` trong `sw.js` đã tăng (nếu đổi `index.html`); dữ liệu cũ có bước chuyển + test.
- [ ] Đã gộp vào `main` cục bộ bằng `--no-ff`, `.autobuild/status.json` ok; chờ "Duyệt PA-x" rồi mới đẩy `main` (không duyệt thì `git revert -m 1 <merge>` trước lần đẩy sau — quyết định 0006).
- [ ] Sau phát hành: dòng mốc vN, `openspec archive <id>`, `knowledge/log.md`.
