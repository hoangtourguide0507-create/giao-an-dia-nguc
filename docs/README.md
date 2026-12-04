# Tài liệu & quy trình làm việc — Giáo Án Địa Ngục

Áp dụng **từ 04/12/2026**. Quy trình cũ (epic theo ngày, `BR.md` / `SA.md` phản ánh `main`, duyệt theo
phương án PA với mốc `vN`) đã bỏ; các file cũ giữ lại để tra, **chỉ đọc**. Thay đổi giờ là OpenSpec
change và **triển khai trực tiếp** ([Quyết định 0007](../knowledge/decisions/0007-bo-pa-trien-khai-truc-tiep.md)).
Quy tắc nhánh, gộp, kiểm thử: [`CLAUDE.md`](../CLAUDE.md).

## 1. Bản đồ tài liệu

| Nơi | Nội dung | Ai cập nhật, khi nào |
|---|---|---|
| [`openspec/specs/`](../openspec/specs/) | **Hành vi hiện tại** của app trên `main`: 23 capability, requirement (ghi mã `BR-xx.y` cũ để tra) + scenario có mã `<capability>.<hành-vi>.<biến-thể>` | Chỉ thay qua archive một change (`openspec archive <id>`) |
| [`openspec/changes/<id>/`](../openspec/changes/) | Một thay đổi đang làm: `proposal.md`, `design.md` + `ui.md`, `tasks.md`, delta `specs/` | Trong suốt change; xong thì vào `archive/` |
| [`openspec/config.yaml`](../openspec/config.yaml) | Bối cảnh và luật viết artifact cho dự án | SA |
| [`knowledge/`](../knowledge/index.md) | Kho tri thức OKF: sản phẩm, kiến trúc hiện tại, tồn đọng (VD-xx), lịch sử PA, khái niệm, dữ liệu, quyết định, giao diện, playbook | SA, cập nhật tại chỗ; lịch sử ở `knowledge/log.md` |
| [`.claude/orchestra.md`](../.claude/orchestra.md) | Hồ sơ dự án: lệnh, ràng buộc, nơi ghi artifact, deploy | SA |
| `BR.md`, `SA.md`, `epics/`, `VAN-DE-VA-CHIEN-LUOC.md`, `adr/0001-bo-nhanh-moc.md` | **Lưu trữ** (PA-1 … PA-62, mốc v1 … v47); ánh xạ ở [`knowledge/product/lich-su-pa.md`](../knowledge/product/lich-su-pa.md) | Không sửa |

## 2. Quy trình cho mỗi yêu cầu

```
 Yêu cầu của anh
      │
 1. Proposal ── openspec/changes/<động-từ>-<tên>/proposal.md: vì sao, thay đổi gì, wireframe,
      │          ảnh hưởng (capability, dữ liệu cũ, offline, vai), ngoài phạm vi
      │  ✋ anh duyệt proposal (cổng duy nhất)
 2. Design   ── design.md (+ ui.md), delta spec; số liệu chuyên môn qua kiem-chung-y-khoa
 3. Tasks    ── tasks.md (scenario, file, lệnh test, điều kiện xong); validate --strict
 4. Test → code ── mỗi task một nhánh cục bộ; test đỏ trước (tên chứa mã scenario), code tới xanh;
      │             gộp --no-ff vào main (hook tự chạy bash tests/chay.sh)
 5. Phát hành ── kiểm xanh → openspec archive <id> → git push origin main → GitHub Pages
      │          (không chờ duyệt thêm; quay lui = git revert -m 1 <commit gộp> rồi đẩy)
```

Chi tiết: [`knowledge/playbooks/quy-trinh-change.md`](../knowledge/playbooks/quy-trinh-change.md),
[`knowledge/playbooks/phat-hanh.md`](../knowledge/playbooks/phat-hanh.md).

- Mã change: kebab, bắt đầu bằng động từ (`add-…`, `fix-…`, `change-…`, `remove-…`). Không cấp mã BR mới.
- Sửa lỗi nhỏ: change `fix-<tên>` chỉ cần `tasks.md` (thêm delta spec nếu thiếu scenario) và proposal ngắn được anh đồng ý.
- Phát hiện lúc code rằng proposal đã duyệt không làm được: dừng, sửa change, xin duyệt lại.
- Xem thử trên máy khi cần: `PORT=<cổng> node scripts/serve.mjs`.

## 3. Quy tắc kiểm thử

```bash
bash tests/chay.sh                 # cổng bắt buộc, chỉ Node, vài giây
npm run check                      # cú pháp index.html + sw.js
npm run test:sw                    # service worker
npx playwright test <tên-file>     # giao diện, theo file liên quan (cần npm install + npx playwright install chromium)
openspec validate --all --strict   # specs + changes
npm run check:okf                  # knowledge/
```

Một test chỉ giữ lại khi: đi theo đường người dùng thật hoặc gọi hàm thuần với dữ liệu nghiệp vụ
có nghĩa; có khẳng định về kết quả người dùng thấy hoặc dữ liệu được lưu; không bật nút đang khoá
hay gọi hàm mà giao diện không cho tới; không viết chỉ để phủ dòng; lỗi đã biết viết `test.fixme`
kèm mã `VD-xx` (danh sách ở [`knowledge/product/ton-dong.md`](../knowledge/product/ton-dong.md)).
Playwright không viết/chạy trên cloud (xem [README](../README.md#quy-tắc-cho-ai-test-playwright)).

## 4. Danh sách kiểm tra khi xong một change (Definition of Done)

- [ ] Proposal đã được anh duyệt trước khi code.
- [ ] Test mới từng đỏ, giờ xanh; tên test chứa mã scenario; `bash tests/chay.sh` và Playwright liên quan xanh.
- [ ] `openspec validate --all --strict`, `npm run check:okf` xanh.
- [ ] `CACHE` trong `sw.js` đã tăng (nếu đổi `index.html`); dữ liệu cũ có bước chuyển + test.
- [ ] Đã gộp vào `main` bằng `--no-ff`, `.autobuild/status.json` ok; `openspec archive <id>`, `knowledge/log.md` cập nhật; `main` đã đẩy.
