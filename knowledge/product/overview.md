---
type: Product
title: Giáo Án Địa Ngục
description: Sổ tay tập tạ PWA tiếng Việt cho người tự tập, học viên và HLV, chạy offline, đồng bộ qua máy chủ Cloudflare của HLV.
tags: [product, pwa, gym]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: br
    resource: ../../docs/BR.md
---

# Sản phẩm

Giáo Án Địa Ngục là sổ tay tập tạ trên điện thoại (PWA, chạy offline, giao diện tiếng Việt) tại
`https://gym.fiddle.vn` (file `CNAME`). App ghi mức tạ từng set, tự gợi ý tuần này nên tập bao
nhiêu kg cho từng bài, gợi ý buổi nào nên tập hôm nay theo độ hồi phục nhóm cơ, theo dõi số đo
cơ thể và ảnh trước/sau. Một máy HLV quản lý tối đa 8 hồ sơ; máy HLV và máy học viên đồng bộ tự
động qua máy chủ Cloudflare Worker của HLV (`push-server/`). Nguồn: `docs/BR.md` §0 (đã lưu trữ).

| Vai trò | Nhu cầu chính |
|---|---|
| Người tự tập (máy chưa có vai) | Biết hôm nay tập gì, tạ bao nhiêu, ghi set nhanh, thấy tiến bộ |
| Học viên (máy vai HV) | Nối máy một lần bằng thẻ QR; nhận giáo án HLV soạn, tự tập, buổi tập tự về máy HLV |
| Huấn luyện viên (máy vai HLV) | Quản lý nhiều học viên, xem ai lỡ buổi / cần lên tạ / đang đau, soạn giáo án, cấp thẻ QR |

# Ràng buộc

- Giữ kiến trúc một file `index.html` + `sw.js`, không bước build — [Quyết định 0001](/decisions/0001-giu-kien-truc-mot-file.md).
- Dữ liệu ở IndexedDB trên máy; máy chủ duy nhất là Worker của HLV — [Kiến trúc hiện tại](/product/kien-truc-hien-tai.md).
- Mọi chữ tiếng Việt, số định dạng Việt (`42,5`); app chỉ gợi ý, không thay HLV hay bác sĩ.
- Con số tập luyện/dinh dưỡng/chấn thương qua agent `kiem-chung-y-khoa` trước khi đưa vào app.
- Chỉ `main` lên remote; GitHub Pages dựng từ `main` /(root); `main` xanh thì đẩy ngay — [Quyết định 0002](/decisions/0002-hook-chi-day-main.md), [0004](/decisions/0004-github-pages-main-root.md), [0007](/decisions/0007-bo-pa-trien-khai-truc-tiep.md).

# Hành vi

Hành vi kiểm thử được nằm trong `openspec/specs/<capability>/spec.md` (23 capability). Tri thức
ở đây giải thích khái niệm, dữ liệu và quyết định; không chép requirement.

# Lịch sử

Từ 18/10 tới 02/12/2026 thay đổi đi theo cách duyệt phương án (PA-1 … PA-62, mốc v1 … v47) — ánh
xạ sang capability hiện tại ở [Lịch sử PA](/product/lich-su-pa.md). Từ 04/12/2026 tài liệu chuyển sang
OpenSpec + OKF ([Quyết định 0003](/decisions/0003-chuyen-tai-lieu-sang-openspec-okf.md)) và bỏ hẳn cách
duyệt PA: change OpenSpec, triển khai trực tiếp ([Quyết định 0007](/decisions/0007-bo-pa-trien-khai-truc-tiep.md)).
