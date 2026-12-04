---
type: Data Store
title: Trạng thái một hồ sơ (state v3)
description: Đối tượng lưu ở kv state / state:<pid> - giáo án, buổi tập, số đo, ảnh body, đau, kế hoạch tuần, cài đặt, dấu đồng bộ.
tags: [data, state, migration]
status: draft
generated: { by: claude-opus-5-5, at: 2026-12-04T04:30:00Z }
sources:
  - id: sa3
    resource: ../../docs/SA.md
---

# Schema

| trường | kiểu | ghi chú |
|---|---|---|
| `v` | 3 | phiên bản lược đồ |
| `updatedAt` | number (ms) | đặt mỗi lần `save()` |
| `days` | Day[] | `{ id, name, exercises: Exercise[], sample? }` |
| `sessions` | Session[] | buổi đã lưu |
| `active` | Session \| null | buổi đang tập dở |
| `body` | `{ id, date, u?, weight?, bodyFat?, muscle?, waist?, visceral?, restHR?, hrv? }[]` | `u` = thời điểm sửa ([PA-48](/product/lich-su-pa.md)) |
| `bodyPhotos` | `{ id, date, t, u?, pose: 'Trước'\|'Nghiêng'\|'Sau', photoId }[]` | ảnh ở store `photos` |
| `pains` | `{ id, area, level: 1\|2\|3, since, note, resolvedAt }[]` | [Đau](/domain/dau.md) |
| `musclePain` | `{ m, at }[]` | báo cơ chưa phục hồi, hết hạn 24 giờ |
| `weekPlans` | `{ 'YYYY-MM-DD(thứ Hai)': { mode, focus, dec, custom, kg, at } }` | tối đa 12 tuần |
| `wpSkip` | 'YYYY-MM-DD' | tuần đã "Để sau" |
| `syncDel` | `{ s: {sessionId: t}, e: {key: t} }` | dấu xoá để đồng bộ |
| `sync` | `{ sent: {id: rev}, gone, ct: { sent, gone, init }, planDiff? }` | trạng thái gửi theo hồ sơ |
| `settings` | object | xem dưới |

**Exercise** `{ id, name, muscle, zone, type: 'lower'|'upper'|'iso', sets, repTarget, repMin, repMax,
dropSet, step, rest (0 = tự động), restV: 2, setup, photos[], currentKg, targetKg, kgSetAt, warmup,
each, gid, cues, vid, vlink, slot, mainSince, alts: Exercise[], srcId?, alias?, angle?, hold?,
hlvNote? (≤ 300), bw?, sec? (≤ 3 nhóm cơ phụ), method? ('may'|'ta-tay'|'khac'), mname? }`.

Trường tuỳ chọn trên hồ sơ (không tăng `v`): `machines` (máy tập của học viên), `machinePick` (máy chọn cho từng bài), `machinePickU`; `planAsk` (HLV: thời điểm học viên nhắc xin giáo án); `settings.ruleSeen` (HLV: chữ ký gợi ý giáo án đã báo, ≤ 20), `settings.askAt` / `askPending` (HV: lời nhắc xin giáo án); `sync.planHold` (HLV: bản gửi đang giữ).

**Session** `{ id, dayId, dayName, date, startedAt, finishedAt, paused, deload, est, focus,
reopened, kcalW?, entries: Entry[] }`; **Entry** `{ exId, name, muscle, note, each, sets: [{ kg,
reps, dr?: 1..3, ef?: 'e'|'m'|'h'|'f' }], wu?: [{kg, reps}] (≤ 6) }`. Trong buổi đang tập set
có thêm `done`, `m`, `man`; entry có `warm[]`.

**settings** (một phần): `name, height, sex, bodyU, setMin: 10, setMax: 20, deloadEvery: 6,
cycleStart, progMode, pace, restMode, tempo, formCues, balCap, balSkip, skin, skin22, mig29, mig31,
sets3, warmAll, notify, sfx, haptics, eff, fxOff, animOff, pushServer, nRemind, nDays[], nTime,
nWeekly, sync`. Khoá dùng chung mọi hồ sơ (`GLOBAL_KEYS`): giao diện, âm thanh/rung/hiệu ứng,
thông báo, `sync` (khoá máy chủ: `hk` của HLV hoặc `dk`, `i`, `ten` của HV; `map`, `seq`,
`selfSeq`, `planH`, `planAt`, `loi`, `ctNeed`, `ctSum`…).

Khoá bị dọn khi khởi động (`purgeJunk` / `purgeStored`, [PA-37](/product/lich-su-pa.md), [PA-41](/product/lich-su-pa.md)): `drv`, `coachLink`,
`syncMark`, `sync.undo`, `sync.prevDays` trong hồ sơ; `acc`, `drvUrl`, `drvKey`, `drvSv`,
`nDrive`, `lastBackupAt`, `lastBackupSess`, `backupSkipAt`, `shareNoAsk`, `alertV17`,
`alertMethod`, `ntfyTopic`, `restAlert`, `shortcutName`, `remindTime`, `remindBefore`, `schedule`
trong cài đặt; `uid` trong danh sách hồ sơ.

# Versions

- v3: lược đồ hiện tại. Các bước chuyển một lần theo cờ: `sets3` ([PA-10](/product/lich-su-pa.md)), `warmAll` ([PA-11](/product/lich-su-pa.md)),
  `skin22` ([PA-22](/product/lich-su-pa.md)), `mig29` ([PA-29](/product/lich-su-pa.md), cả trong `normState` khi nhận gói đồng bộ), `mig30`
  (`profiles.coach`, [PA-38](/product/lich-su-pa.md)), `mig31` (gắn lại buổi, [PA-45](/product/lich-su-pa.md)), đổi tên `BW_OLD` ([PA-60](/product/lich-su-pa.md)).
- Trường thêm sau v3 đều tuỳ chọn, không tăng `v`: `angle`, `hold`, `hlvNote`, `bw`, `kcalW`,
  `wu`, `u`, `bodyU`, `musclePain`, `sync.ct`.
- Cách thêm bước chuyển: [Playbook chuyển đổi dữ liệu](/playbooks/chuyen-doi-du-lieu.md).

# Examples

`{ "v": 3, "days": [{ "id": "d1", "name": "Lưng", "exercises": [{ "id": "e1", "name": "Kéo xô", "muscle": "Lưng", "type": "upper", "sets": 3, "repTarget": 10, "repMin": 8, "step": 2.5, "currentKg": 40 }] }], "sessions": [], "active": null }`
