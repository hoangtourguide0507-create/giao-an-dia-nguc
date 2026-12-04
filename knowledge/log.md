# Log

## 2026-12-04

- add-hv-nhac-hlv-gui-giao-an: máy HV chưa có giáo án có nút Nhắc HLV gửi giáo án (khoá 12 giờ, gửi lại khi có mạng); loại bản ghi mới `xin@hv`, máy chủ báo HLV, Phòng HLV có mục "đang chờ giáo án". Triển khai Worker trước khi đẩy `main`.

- change-may-chua-vai-bam-giao-an-hlv: máy chưa vai bị khoá giáo án như máy HV (`planLocked` = `hubRole() !== 'hlv'`), chỉ bám giáo án HLV gửi; màn chờ/chào mừng chỉ còn quét QR; thêm quyết định 0008, sửa `vai-may.md`.

- remove-pa-references: dọn tên PA khỏi chú thích `index.html`, `push-server`, tên/tiêu đề test và hai mockup `thiet-ke/` (đổi tên theo nội dung); xoá mục "Nợ dọn" khỏi `ton-dong.md`. Không đổi hành vi.
- drop-pa-flow: bỏ cách duyệt theo phương án (PA) — thêm quyết định 0007 (triển khai trực tiếp, mã change động từ, không mã BR mới), 0005 và 0006 chuyển deprecated; thêm `product/lich-su-pa.md` (PA-1 … PA-62 → mốc, BR, capability); nhắc PA trong specs/knowledge chuyển thành liên kết tới bảng ánh xạ; viết lại playbook phát hành, quy trình change; `ton-dong.md` thêm nợ dọn tên PA trong mã/test; ADR 0001 lưu trữ.

- setup-openspec-okf (vòng 2, theo trả lời của chủ repo): quyết định 0001–0005 chuyển stable (chủ repo duyệt); thêm 0006 (gộp main cục bộ, "Duyệt PA-x" chỉ chặn đẩy; tên change pa-<số>-…, BR-51); playbook phát hành / quy trình change cập nhật; xoá agent trien-khai-pa, duyet-pa.

- setup-openspec-okf: tạo bundle từ `docs/SA.md`, `docs/BR.md` §0 và `docs/VAN-DE-VA-CHIEN-LUOC.md` — product (overview, kiến trúc hiện tại, tồn đọng), 18 khái niệm domain, 4 data store, 5 quyết định (0001 giữ kiến trúc một file, 0002 hook chỉ đẩy main, 0003 chuyển sang OpenSpec + OKF, 0004 Pages từ main /(root), 0005 giữ mốc ADR 0001), 2 UI pattern, 4 playbook. Main specs: 23 capability trong `openspec/specs/`.
