---
type: History
title: Lịch sử phương án PA-1 … PA-62 và nơi chúng nằm bây giờ
description: Bảng ánh xạ mọi phương án (PA) cũ sang trạng thái, mốc duyệt vN + SHA, mã BR và capability OpenSpec hiện tại; cách làm PA đã bỏ từ 04/12/2026.
tags: [history, pa, migration]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T08:00:00Z }
sources:
  - id: adr
    resource: ../../docs/adr/0001-bo-nhanh-moc.md
  - id: epics
    resource: ../../docs/epics/
---

# Cách đọc

Từ 18/10 tới 02/12/2026 mỗi thay đổi là một **phương án (PA)**: nhánh `pa-<số>-<tên>`, chủ repo
nhắn "Duyệt PA-x", mốc `vN` ghi vào [ADR 0001](../../docs/adr/0001-bo-nhanh-moc.md). Cách làm này
**đã bỏ từ 04/12/2026** ([Quyết định 0007](/decisions/0007-bo-pa-trien-khai-truc-tiep.md)); thay đổi
mới là OpenSpec change có mã động từ (`add-…`, `fix-…`, `change-…`). Bảng dưới giữ dấu vết: PA nào đã
lên `main`, ở mốc nào, và hành vi của nó giờ nằm ở capability nào trong `openspec/specs/`.

Nguồn: bảng mốc ADR 0001, `git log main`, `docs/epics/*.md`, `docs/BR.md` (đều lưu trữ). Trạng thái:
**lên main** = hành vi còn trong app; **lên main, đã gỡ** = từng phát hành rồi bị PA sau gỡ;
**bỏ** = không bao giờ lên main; **?** = không tìm thấy dấu vết.

Lưu ý: số PA không hoàn toàn khớp giữa các nguồn từ PA-45 tới PA-47 (BR.md ghi "PA-45 · 2" và
"PA-46 · BR-35" cho phần mà ADR ghi là PA-46 và PA-47). Bảng theo ADR; mã BR là mốc tra cứu chắc chắn hơn.

# Bảng ánh xạ

| PA | Nội dung | Trạng thái | Mốc · SHA | BR | Capability hiện tại |
|---|---|---|---|---|---|
| PA-1 | Đồng bộ hai chiều HLV ⇄ học viên bằng QR + file | lên main, đã gỡ (PA-19, PA-35) | trước v2 (`7bdee0a`) | BR-13, BR-14 | — (thay bằng `sync`) |
| PA-2 | Lưu ý form lên đầu bài + nút chọn mức | lên main | v2 · `42084a3` | BR-11.4 | `tai-khoan`, `buoi-tap` |
| PA-3 | Bỏ chế độ Story, một màn tập duy nhất | lên main | v3 · `566ed71` | BR-03.2 | `buoi-tap` |
| PA-4 | Sửa quét QR, nhận file từ Zalo | lên main (gộp PA-5), đã gỡ | v4 · `c836a7d` | BR-13 | — |
| PA-5 | Chỉ dùng mã QR + file của một người | lên main, đã gỡ | v4 · `c836a7d` | BR-13 | — |
| PA-6 | Mỗi lần gửi một mã QR đứng yên | lên main, đã gỡ | v5 · `0da0b5f` | BR-13 | — |
| PA-7 | Bỏ Trắng Tinh/Neon, Đen Vàng, hiệu ứng | lên main (gộp PA-9), giao diện thay ở PA-22 | v6 · `db8edca` | BR-11.1, 11.2 | `ui` |
| PA-8 | Sửa thẻ khoe buổi tập, lỗi chuyển bài | lên main (gộp PA-9), thẻ khoe gỡ ở PA-9 | v6 · `db8edca` | BR-03 | `buoi-tap` |
| PA-9 | Sửa khởi động, drop set 3 set, Phím tắt iPhone, hiệu ứng | lên main (Phím tắt gỡ ở PA-19) | v6 · `db8edca` | BR-03.6, 03.7 | `buoi-tap`, `nghi` |
| PA-10 | Nền tĩnh, 3 set, gợi ý tạ theo nấc máy | lên main | v7 · `61965a7` | BR-05, BR-07.3, BR-20.1 (`sets3`) | `goi-y-ta`, `du-lieu-cu` |
| PA-11 | Gợi ý khởi động cho mọi bài | lên main | v9 · `69b8095` (quay lại PA-11) | BR-03.6, BR-20.1 (`warmAll`) | `buoi-tap`, `du-lieu-cu` |
| PA-12 | Đấu với lần trước, giọng HLV, nhật ký đau thông minh | bỏ (v9 quay lại PA-11) | — | — | — |
| PA-13 | Chấm độ khó sau mỗi set, báo cáo tháng | lên main (báo cáo tháng gỡ ở PA-14) | v10 · `7ca37b8` | BR-03.5, BR-17 | `buoi-tap` |
| PA-14 | Bỏ báo cáo tháng | lên main | v11 · `51ea220` | BR-17 (bỏ) | — |
| PA-15 | Tài liệu BR/SA, bộ test, dọn mã chết | lên main | v17 · `faddb20` | — | (tài liệu, test) |
| PA-16 | Thông báo của app + máy chủ thông báo Cloudflare | lên main | v11 · `51ea220` | BR-22 | `thong-bao`, `nghi` |
| PA-17 | Agent dự án + bộ kiểm thử trong repo | lên main | v11 · `51ea220` | — | (`.claude/agents`, `tests/`) |
| PA-18 | Drive tự động trên máy HLV | lên main, đã gỡ (PA-35) | v12 · `6d7c4b5` | BR-14 | — |
| PA-19 | Chỉ đồng bộ qua Drive; bỏ Phím tắt iPhone; Notification API | lên main (Drive gỡ ở PA-35) | v12 · `6d7c4b5` | BR-04.4, BR-13, BR-22.1 | `nghi`, `thong-bao`, `tai-khoan` (mã cũ) |
| PA-20 | Agent ux-ui + bộ hiệu ứng theo clip mẫu | lên main | v13 · `9d50fb4` | BR-11.2 | `ui` |
| PA-21 | Tài khoản đăng nhập HLV + học viên | lên main, đã gỡ (PA-35) | v14 · `20b68ff` | BR-21 | — |
| PA-22 | Thiết kế lại giao diện và điều hướng | lên main | v15 · `f197c57` | BR-00.4–00.6, BR-11.1 (`skin22`) | `app-shell`, `ui`, `trang-chu` |
| PA-23 | Gắn sẵn máy chủ thông báo | lên main | v16 · `564486f` | BR-22.2 | `thong-bao` |
| PA-24 | — | ? (không có dấu vết) | — | — | — |
| PA-25 | Sửa mã băm ảnh qua Drive (VD-33) | lên main, phần Drive đã gỡ | gộp trước v18 | VD-33 | — |
| PA-26 | Duyệt Deload khi chưa có chu kỳ (VD-31); giữ Đen Tuyền (VD-32) | lên main | gộp trước v18 | BR-07.5, BR-11.1 | `ke-hoach-tuan`, `ui` |
| PA-27 | Nút "Gửi giáo án" ở Phòng HLV (VD-02) | lên main, đã thay (Thẻ QR, BR-24.19) | gộp trước v18 | VD-02 | `hlv` |
| PA-28 | Deload tự sang chu kỳ mới; xoá dữ liệu giữ thư viện hình; dọn video | lên main | gộp trước v18 | BR-05.4, BR-11.7 | `goi-y-ta`, `tai-khoan` |
| PA-29 | Sửa chữ và hành vi (VD-05, 06, 12, 16, 18): BMI, đau + deload, `mig29` | lên main | gộp trước v18 | BR-05.3, 05.5, BR-07.3, BR-10.3, BR-11.5 | `goi-y-ta`, `co-the`, `ke-hoach-tuan`, `du-lieu-cu` |
| PA-30 | CI GitHub Actions (VD-22) | bỏ (chưa làm) | — | VD-22 | — ([Tồn đọng](/product/ton-dong.md)) |
| PA-31 | — | ? (không có dấu vết) | — | — | — |
| PA-32 | Chia sẻ kết quả buổi với PT bằng link và QR | lên main, đã gỡ (PA-36) | v18 · `36654ec` | BR-23 | — |
| PA-33 | Máy chủ đồng bộ `/s/*`; PA-33b passkey + ảnh máy tập | lên main (passkey không còn dùng) | v19 · `49252cf`, v20 · `43d1531` | BR-24 | `sync` |
| PA-34 | App dùng máy chủ đồng bộ (34.1–34.6: đăng ký HLV, nối HV, kéo buổi, giáo án, thông báo) | lên main | v22 · `89b23bf` | BR-24.1–24.15 | `sync`, `thong-bao` |
| PA-35 | Gỡ Google Drive và tài khoản Apps Script | lên main | v22 · `89b23bf` | BR-14, BR-21 (bỏ) | — |
| PA-36 | Gỡ sao lưu/khôi phục file, chia sẻ với PT, nhắc sao lưu | lên main | v21 · `c7fcfe2` | BR-15, BR-23 (bỏ) | — |
| PA-37 | Dọn dữ liệu rác của tính năng đã gỡ | lên main | v22 · `89b23bf` | — | `du-lieu-cu` |
| PA-38 | Vai của máy lấy từ mã QR, bỏ chế độ HLV | lên main | v23 · `f83fb54` | BR-25 | `nguoi-tap` |
| PA-39 | Tài khoản HLV: thẻ QR học viên, đăng nhập bằng QR hoặc mã | lên main | v24 · `5031028` | BR-26 | `tai-khoan` |
| PA-40 | Popup, chữ không chọn được, đồng bộ tự động, lịch tập, báo cơ chưa phục hồi | lên main | v25 · `eea712f` | BR-27 | `ui`, `app-shell`, `sync`, `giao-an`, `hoi-phuc`, `huong-dan` |
| PA-41 | Gỡ Artifact (đồng bộ Claude), bỏ hoàn tác / đồng bộ tay | lên main | v26 · `59007dc` | BR-18 (bỏ), BR-24.22 | `sync` |
| PA-42 | Máy HLV trống tự có học viên | lên main | `d0ad77e` (không có dòng mốc riêng) | BR-24.24 | `sync` |
| PA-43 | Báo lỗi khi máy chủ không còn công nhận máy | lên main | v27 · `05b7c29` | BR-24.25 | `sync` |
| PA-44 | Hồ sơ tập của HLV đồng bộ giữa các máy | lên main | v28 · `311641f` | BR-28 | `ho-so-hlv` |
| PA-45 | Giáo án HLV (khoá mức tạ, ghi chú), Đã tập, chất lượng buổi | lên main | v29 · `d1dbfb1` | BR-30, BR-31, BR-32 | `hlv`, `goi-y-ta` |
| PA-46 | HLV xem lịch sử học viên; endpoint admin chỉ đọc | lên main | v30 · `d02e873`, v34 · `981b98b` | BR-33, BR-34 | `hlv` |
| PA-47 | Hướng dữ liệu: giáo án HLV → HV, lịch sử HV → HLV; tự chỉnh set | lên main | v31 · `0e51780` | BR-35, BR-36 | `sync`, `giao-an`, `hlv`, `buoi-tap` |
| PA-48 | Số đo, ảnh body, chiều cao HV → HLV | lên main | v32 · `1f8fdc7` | BR-37 | `co-the`, `thong-bao` |
| PA-49 | Tiến độ so cùng khoảng ngày, sức mạnh theo bài chung | lên main | v33 · `330493c` | BR-38 | `tien-do` |
| PA-50 | Cân vùng cơ trong ngày tập, góc, vùng thiếu, biến thể | lên main | v35 · `9a5a736` | BR-39.1–39.10 | `can-vung-co` |
| PA-51 | Trần set mỗi nhóm cơ do người dùng chọn | lên main | v36 · `c55f980` | BR-39.11 | `can-vung-co` |
| PA-52 | Kiểm tra giáo án tuần: vùng cơ bị bỏ quên | lên main | v37 · `168ce56` | BR-40 | `can-vung-co` |
| PA-53 | Kcal vận động của buổi tập | lên main | v38 · `98f5d6a` | BR-41 | `buoi-tap`, `tien-do` |
| PA-54 | Màn chúc mừng kết thúc buổi | lên main | v39 · `bbf6948` | BR-42 | `buoi-tap` |
| PA-55 | Hết giờ nghỉ sau set cuối báo bài kế tiếp | lên main | v40 · `5c0d010` | BR-43 | `nghi` |
| PA-56 | Bỏ ô nấc tạ, tăng tạ theo chuẩn, nhãn ngắn | lên main | v41 · `bf18aa8` | BR-44 | `giao-an`, `goi-y-ta`, `tien-do` |
| PA-57 | Giáo án tại nhà, bài không tạ có nấc | lên main | v42 · `48d3537` | BR-45 | `bai-khong-ta` |
| PA-58 | Bài không tạ, ôm/đeo tạ, máy trợ lực, bài tính giây | lên main | v43 · `8f19484` | BR-46 | `bai-khong-ta` |
| PA-59 | Giáo án mẫu cho mọi hồ sơ | lên main | v44 · `d0f7cf6` | BR-47 | `giao-an` |
| PA-60 | Bỏ chữ "tự trọng", bài 0 kg ghi "Không tạ" | lên main | v45 · `0a6165f` | BR-48 | `bai-khong-ta`, `du-lieu-cu` |
| PA-61 | Độ hồi phục: bài gập hông, gộp nhóm chân, đoán nhóm cơ | lên main | v46 · `119bff0` | BR-49 | `hoi-phuc`, `giao-an` |
| PA-62 | Set khởi động tính vào tổng tạ, đếm ngược vào set chính | lên main | v47 · `41d2051` | BR-50 | `buoi-tap`, `nghi`, `tien-do` |

Mốc không gắn PA: v1 `982a9b2` (tệp đầu tiên), v8 `8406a6e` (dựng lại Pages). Mốc v47 là mốc
cuối; không ghi mốc mới.

# Tên PA còn trong mã và test

Không đổi trong change `drop-pa-flow` (chỉ tài liệu); danh sách dọn ở [Tồn đọng](/product/ton-dong.md).
