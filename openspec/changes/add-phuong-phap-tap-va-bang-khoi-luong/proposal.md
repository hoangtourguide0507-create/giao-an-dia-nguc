# Proposal

## Why

Học viên tập ở phòng gym có máy và tạ tay với các nấc khối lượng khác nhau, nhưng app chỉ có một "nấc" chung cho cả bài. Gợi ý tăng tạ, set khởi động và làm tròn vì vậy hay ra số không có thật ở phòng (ví dụ 47,5 kg trên máy chỉ có nấc 5 kg), và học viên phải tự sửa lại mỗi buổi. Khái niệm: [Bài tập](/knowledge/domain/bai-tap.md), [Gợi ý mức tạ](/knowledge/domain/goi-y-ta.md), [Hướng dữ liệu](/knowledge/domain/huong-du-lieu.md).

Đây là change thứ ba (sau `add-nhom-co-chinh-phu-cho-bai` và `add-quy-tac-giao-an-theo-nhom-co`), nhưng độc lập với hai change kia nên có thể làm song song nếu chủ repo muốn.

## What Changes

- **Phương pháp tập của bài**: HLV chọn cho mỗi bài một phương pháp: một loại **máy** cụ thể (ví dụ "Máy đạp chân"), **tạ tay**, hoặc **khác** (tạ đòn, không tạ, dây kháng lực…; hành vi như hiện nay). Bài mới có phương pháp mặc định đoán từ tên và dụng cụ; bài cũ chưa có phương pháp giữ nguyên hành vi.
- **Máy tập của học viên**: học viên thêm, sửa, xoá máy thật ở phòng tập của mình (tên, kiểu, bảng khối lượng) và chọn máy cho từng bài; lựa chọn được nhớ cho các buổi sau. Máy tập lưu ở IndexedDB và **đồng bộ lên máy chủ** (loại bản ghi mới `may@hv` và `may-chon@hv`, HLV chỉ đọc); máy mới của học viên lấy lại được.
- **Bảng khối lượng**: máy có bảng cố định (danh sách mức, ví dụ stack 5, 10, 15…) hoặc **tự do** (máy đạp chân và những máy gắn đĩa tuỳ ý). Tạ tay mặc định 2,5 · 5 · 7,5 · 10 · 12,5 · 15 … kg mỗi tay (chốt với chủ repo), học viên sửa được theo phòng của mình.
- **Bám bảng**: với bảng cố định, tăng/giảm tạ, gợi ý mức tạ và set khởi động chỉ rơi vào các mức có trong bảng; **người dùng gõ tay thì giữ đúng số đã gõ**. Với bảng tự do hoặc bài chưa chọn máy, dùng nấc nhỏ như hiện nay.
- **Nấc tạ đơn mới 2,5 kg** cho bài mới (thay 2 kg); bài cũ giữ nấc đã lưu.
- Máy chủ `push-server/` thêm hai loại bản ghi; **triển khai Worker trước khi đẩy `main`**; app cũ bỏ qua loại lạ.

## Capabilities

### New Capabilities
- `phuong-phap-tap`: phương pháp tập của bài, máy tập và bảng khối lượng của học viên, quy tắc bám bảng.

### Modified Capabilities
- `giao-an`: "Thêm bài" và "Bỏ ô nấc tạ": nấc tạ đơn bài mới 2,5 kg.
- `khoi-dau`: giáo án mẫu 4 ngày: bài tạ đơn nấc 2,5 kg.

## Impact

- **Vai**: HLV chọn phương pháp; HV (và máy chưa vai đã nối) chọn máy cụ thể và bảng khối lượng; HLV đọc tên máy của học viên. Máy chưa vai không có kênh đồng bộ nên máy chỉ lưu trên máy.
- **Offline / máy chủ**: mọi tính toán chạy offline từ dữ liệu trên máy. Có máy chủ thì máy tập và lựa chọn tự đồng bộ (tối đa như các bản ghi `ho-so@hv`); mất mạng thì gửi lại khi có mạng, máy chủ lỗi không chặn buổi tập.
- **Dữ liệu cũ**: không chuyển đổi, không cờ mig; trường mới tuỳ chọn (`method`, `mname` trên bài; `machines`, `machinePick` trên hồ sơ), không tăng `v`. Test "mở dữ liệu bản cũ" cho bài chưa có phương pháp.
- **Máy chủ**: thêm vào `CT_KINDS`; cần test `test_hub_sync.mjs`.
- **Cache**: tăng `CACHE` trong `sw.js`.
- **Y khoa**: bảng tạ tay mặc định 2,5 kg và nấc máy stack 2,5/4,5/5 kg đã đối chiếu mức tin cậy trung bình, không có khảo sát chính thức; vì vậy bảng luôn sửa được và không ép làm tròn khi người dùng gõ tay.

## Ngoài phạm vi

- Không đổi quy tắc tăng tạ 2-for-2, tuần deload, kế hoạch tuần (chỉ làm tròn kết quả theo bảng).
- Không có kho máy dùng chung giữa nhiều học viên, không đồng bộ ngược máy từ HLV sang học viên.
- Không đổi nhóm cơ (change 1) và luật giáo án (change 2).
- Không đổi hồ sơ tự tập của HLV: HLV tập với máy và bảng của riêng mình theo cùng cơ chế nhưng không gửi lên máy chủ.

## Giả định (chủ repo có thể đổi khi duyệt)

- Phương pháp có ba nhánh `may` / `ta-tay` / `khac` để tạ đòn và bài không tạ không bị ép vào hai nhánh.
- Lựa chọn máy của học viên là dữ liệu riêng của học viên; giáo án HLV gửi lại không ghi đè.
