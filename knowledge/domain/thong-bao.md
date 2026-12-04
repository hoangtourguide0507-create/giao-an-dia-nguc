---
type: Domain Concept
title: Thông báo
description: Thông báo hệ thống từ app (Notification) và Web Push từ push-server - hết giờ nghỉ, nhắc lịch, dữ liệu mới.
tags: [domain, thong-bao]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: spec-thong-bao
    resource: /openspec/specs/thong-bao/spec.md
---

# Thông báo

- **Cục bộ**: `notifyRestEnd` khi hết giờ nghỉ mà trang ẩn (`showNotification` của service worker, dự phòng `new Notification`, `tag: 'rest'`).
- **Web Push**: `push-server/src/index.js` (VAPID tự sinh); API `GET /vapid`, `POST /sub`, `/schedule`, `/cancel`, `/remind`, `/notify`, `/test`; giới hạn 3.000 máy, 20 luật nhắc, 200 chủ đề mỗi máy.
- Dữ liệu mới giữa hai máy: HV tập xong → HLV; HLV đổi giáo án → HV; HV nhắc xin giáo án (`xin@hv`) → HLV, tối đa một lần mỗi 12 giờ (cùng công tắc `nSync`).
- Địa chỉ: `pushBase() = settings.pushServer || PUSH_SERVER` (`https://gadn-push.sakutara.workers.dev`).
- Chủ đề băm `drvTopic = SHA-256(mã:id:phía)[:32]` để chỉ hai máy cùng liên kết nhận tin của nhau; đồng bộ `/s/*` báo qua `/s/dk`.
- Trên iPhone chỉ chạy khi mở app từ icon màn hình chính (iOS ≥ 16.4). Chưa kiểm trên iPhone thật cho thông báo dữ liệu mới.

Hành vi kiểm thử được: `openspec/specs/thong-bao/spec.md`.
