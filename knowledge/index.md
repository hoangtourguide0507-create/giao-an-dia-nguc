---
okf_version: "0.2"
---

# Giáo Án Địa Ngục — kho tri thức

Bundle OKF v0.2. Hành vi kiểm thử được ở `/openspec/specs/`; tài liệu cũ (lưu trữ) ở `docs/`. Lịch sử phương án PA và mốc v1–v47: [Lịch sử PA](product/lich-su-pa.md).

# Product

* [Kiến trúc hiện tại (as-is)](product/kien-truc-hien-tai.md) - Bản đồ module, kho dữ liệu, luồng chính, kiểm thử và nợ kỹ thuật của app trên main tại mốc v47 (commit 41d2051).
* [Lịch sử phương án PA-1 … PA-62 và nơi chúng nằm bây giờ](product/lich-su-pa.md) - Bảng ánh xạ mọi phương án (PA) cũ sang trạng thái, mốc duyệt vN + SHA, mã BR và capability OpenSpec hiện tại; cách làm PA đã bỏ từ 04/12/2026.
* [Giáo Án Địa Ngục](product/overview.md) - Sổ tay tập tạ PWA tiếng Việt cho người tự tập, học viên và HLV, chạy offline, đồng bộ qua máy chủ Cloudflare của HLV.
* [Tồn đọng — vấn đề mở, việc chưa làm, yêu cầu đã bỏ](product/ton-dong.md) - Các vấn đề VD-xx còn mở, các mục "chưa làm" trong BR/SA và các nhóm BR đã bỏ, chuyển từ docs/VAN-DE-VA-CHIEN-LUOC.md và docs/BR.md.

# Decisions

* [0001 Giữ kiến trúc một file, chuẩn hoá quy trình](decisions/0001-giu-kien-truc-mot-file.md) - Giữ index.html một file, sw.js, push-server/ và lưu trữ IndexedDB như hiện có; chấp nhận lệch khỏi stack mặc định của orchestra.
* [0002 Hook orchestra - chỉ main lên remote, tự kiểm sau khi gộp](decisions/0002-hook-chi-day-main.md) - Cài đủ hook orchestra; nhánh việc chỉ ở máy, chỉ main được đẩy; post-merge chạy bash tests/chay.sh; bỏ xem thử bằng raw.githack.
* [0003 Chuyển tài liệu sang OpenSpec + OKF, giữ file cũ để tra](decisions/0003-chuyen-tai-lieu-sang-openspec-okf.md) - BR.md thành openspec/specs theo capability, SA.md thành bundle knowledge/, mỗi thay đổi là một OpenSpec change; docs cũ lưu trữ chỉ đọc.
* [0004 GitHub Pages dựng từ main /(root)](decisions/0004-github-pages-main-root.md) - Pages tiếp tục phục vụ thẳng thư mục gốc của main (không build vào docs/); docs/ là tài liệu; thêm .nojekyll và robots.txt.
* [0005 Giữ bảng mốc duyệt vN trong ADR 0001](decisions/0005-moc-duyet-giu-adr-0001.md) - Mỗi lần chủ repo duyệt và main được phát hành, thêm một dòng vN | SHA | ngày | nội dung vào docs/adr/0001-bo-nhanh-moc.md; "Duyệt lại vX" giữ như cũ.
* [0006 Gộp vào main cục bộ trước, "Duyệt PA-x" chỉ chặn việc đẩy main; đặt tên change](decisions/0006-gop-cuc-bo-duyet-de-day.md) - Task gộp vào main trên máy khi review/QA xong; lệnh "Duyệt PA-x" là cổng đẩy main lên GitHub; change id pa-<số>-<động-từ>-<tên> từ PA-63, mã BR mới từ BR-51.
* [0007 Bỏ cách duyệt theo phương án (PA), triển khai trực tiếp qua OpenSpec + OKF](decisions/0007-bo-pa-trien-khai-truc-tiep.md) - Không còn nhánh/mã PA, "Duyệt PA-x", "Duyệt lại vX" hay mốc vN; change OpenSpec mã động từ, chủ repo chỉ duyệt proposal, build xong và main xanh thì archive và đẩy main ngay.
* [0008 Máy chưa có vai bám giáo án HLV, không tự soạn giáo án](decisions/0008-may-chua-vai-bam-giao-an-hlv.md) - Chỉ máy HLV soạn giáo án; máy HV và máy chưa vai chỉ nhận giáo án HLV gửi.
* [0009 Gợi ý giáo án theo đối chiếu y khoa, không theo luật cứng](decisions/0009-goi-y-giao-an-theo-doi-chieu-y-khoa.md) - Số bài mỗi ngày và số bài cùng nhóm cơ chính chỉ là nhắc mềm 3 / 8 / 4.
* [0010 Bảng khối lượng theo máy tập của học viên](decisions/0010-bang-khoi-luong-may-tap.md) - Học viên khai báo máy và bảng khối lượng; gợi ý tạ bám bảng cố định.
* [0011 Bỏ Kế hoạch tuần, lên tạ theo rep thay vì theo tuần](decisions/0011-bo-ke-hoach-tuan-tang-theo-rep.md) - Gỡ Kế hoạch tuần và lộ trình 8 tuần; tăng theo rep là cách gợi ý lên tạ duy nhất.

# Domain

* [Bài tập](domain/bai-tap.md) - Một bài trong giáo án với mức tạ, nấc, số set, rep, nghỉ, kiểu bài, vùng cơ và lịch sử riêng.
* [Buổi tập](domain/buoi-tap.md) - Một lần tập thật (Session) gồm các entry bài với set đã làm; đang tập nằm ở state.active.
* [Chu kỳ & deload](domain/chu-ky.md) - Chu kỳ 6 tuần tập + 1 tuần deload tính từ cycleStart; tự sang chu kỳ mới sau tuần deload.
* [Cơ thể và số đo](domain/co-the.md) - Số đo theo ngày (cân, mỡ, cơ, eo, mỡ nội tạng, nhịp tim nghỉ, HRV), ảnh trước/sau, chiều cao, giới tính.
* [Đau và chấn thương](domain/dau.md) - Bản ghi đau theo 9 vùng cơ thể và 3 mức, ảnh hưởng gợi ý tạ và bài trong buổi.
* [Đồng bộ](domain/dong-bo.md) - Cơ chế gửi và kéo dữ liệu giữa máy và máy chủ Cloudflare của HLV - lúc nào chạy, gộp thế nào, lỗi xử lý ra sao.
* [Giáo án](domain/giao-an.md) - Tập hợp ngày tập của một hồ sơ; mỗi ngày gồm các bài chính và bài thay thế.
* [Gợi ý mức tạ](domain/goi-y-ta.md) - Cách app chọn mức kg (và nhãn) cho từng bài mỗi buổi từ lịch sử, khoảng rep, chu kỳ, đau và khoá HLV.
* [Hồ sơ HLV](domain/ho-so-hlv.md) - Hồ sơ tự tập của HLV, id cố định sl:tu-tap trên máy và trên máy chủ, đồng bộ giữa các máy HLV.
* [Hồ sơ người tập](domain/ho-so.md) - Một người tập trên máy với dữ liệu riêng; máy có tối đa 8 hồ sơ, cài đặt dùng chung.
* [Độ hồi phục nhóm cơ](domain/hoi-phuc.md) - Mức sẵn sàng của từng nhóm cơ tính từ lần tập gần nhất có ≥ 2 set, cần 72 giờ (nhóm lớn) hoặc 48 giờ.
* [Hướng dữ liệu](domain/huong-du-lieu.md) - Giáo án chỉ đi HLV → học viên; lịch sử tập và dữ liệu cơ thể chỉ đi học viên → HLV.
* [Kiểu tải của bài](domain/kieu-tai.md) - Cách đọc số kg của bài - tạ thường, tạ ôm/đeo thêm, không tạ thuần, máy trợ lực, bài tính giây.
* [Mã QR và thẻ](domain/ma-qr.md) - Mã HLV GAH1 (đăng ký máy HLV) và thẻ học viên GAV1 (nối máy học viên); mã kiểu cũ chỉ được nhận diện để từ chối.
* [Thông báo](domain/thong-bao.md) - Thông báo hệ thống từ app (Notification) và Web Push từ push-server - hết giờ nghỉ, nhắc lịch, dữ liệu mới.
* [Tổng tạ và so sánh kỳ](domain/tong-ta.md) - Tấn tạ = Σ kg × rep (tạ đơn ×2, drop và khởi động tính), và cách so kỳ này với kỳ trước.
* [Vai của máy](domain/vai-may.md) - Mỗi máy có đúng một vai - HLV (mã GAH1), HV (thẻ GAV1) hoặc chưa có vai - quyết định tính năng và quyền sửa.
* [Vùng cơ](domain/vung-co.md) - Phân chia chi tiết dưới nhóm cơ (ngực trên/giữa/dưới, 3 đầu vai…) dùng cho cân vùng cơ, vùng còn thiếu và kiểm tra tuần.

# Data

* [IndexedDB so-ta và localStorage](data/indexeddb.md) - Kho dữ liệu trên máy - IndexedDB so-ta v1 với store kv (hồ sơ, trạng thái) và photos (ảnh, hình, video); localStorage chỉ giữ giao diện.
* [Máy chủ đồng bộ (SQLite của Durable Object)](data/may-chu-rec.md) - Bảng tv, tb, rec, meta, img, chal, pk trong push-server/src/sync.js và các loại bản ghi plan@hlv, buoi, do@hv, anh@hv, ho-so@hv, dau@hv, ten@hlv.
* [Trạng thái một hồ sơ (state v3)](data/state-ho-so.md) - Đối tượng lưu ở kv state / state:<pid> - giáo án, buổi tập, số đo, ảnh body, đau, cài đặt, dấu đồng bộ.
* [Thư viện hình minh hoạ (Free Exercise DB, gói GAP1)](data/thu-vien-hinh.md) - Hình minh hoạ 2 tư thế cho ~873 bài, tải lẻ từ GitHub hoặc theo 2 gói exdb-1.bin, exdb-2.bin, lưu ở store photos.

# UI

* [Vỏ app và điều hướng](ui/app-shell.md) - Bố cục một cột cho điện thoại - đầu trang, #view, thanh nghỉ, thanh dưới 5 mục, sheet, hộp báo, toast.
* [Giao diện, màu và hiệu ứng](ui/giao-dien.md) - Hai giao diện Hổ Phách và Đen Tuyền bằng biến CSS, quy tắc hiệu ứng, thư viện lớp hiệu ứng có sẵn và gu của chủ repo.

# Playbooks

* [Thêm bước chuyển đổi dữ liệu cũ](playbooks/chuyen-doi-du-lieu.md) - Cách đổi định dạng dữ liệu mà máy người dùng (và máy chưa cập nhật) không mất dữ liệu.
* [Phát hành lên GitHub Pages (triển khai trực tiếp)](playbooks/phat-hanh.md) - Sau khi change gộp vào main cục bộ và kiểm sau gộp xanh - archive, đẩy main, kiểm Pages; quay lui bằng git revert.
* [Quy trình một thay đổi (OpenSpec change, triển khai trực tiếp)](playbooks/quy-trinh-change.md) - Từ yêu cầu của chủ repo tới main - proposal được duyệt, design, tasks, nhánh task cục bộ, gộp, kiểm, archive, đẩy main.
* [Sửa và triển khai máy chủ push-server](playbooks/trien-khai-may-chu.md) - Kiểm và triển khai Cloudflare Worker push-server/ trước khi phát hành app cần nó.
