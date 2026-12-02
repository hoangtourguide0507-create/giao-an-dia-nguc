// BR-49 (PA-61) Độ hồi phục nhóm cơ: bài gập hông không giữ nhóm Lưng, gộp nhóm chân, đoán nhóm cơ theo tên. Hàm thuần.
// Tình huống anh báo 02/12/2026 16:05: tập lưng 29/11, tập chân (có Deadlift) 01/12 → app báo Lưng còn ~2 ngày, "chân" còn 22 giờ.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const cut = (a, b) => { const i = html.indexOf(a); if (i < 0) return ''; const j = html.indexOf(b, i); return html.slice(i, j); };
const fn = name => { const a = html.indexOf(name); if (a < 0) return ''; const b = html.indexOf('\n}', a); return html.slice(a, b + 2); };
const line = start => { const a = html.indexOf(start); return a < 0 ? '' : html.slice(a, html.indexOf('\n', a)); };

const NOW = Date.parse('2026-12-02T16:05:00+07:00');
class FD extends Date { static now() { return NOW; } }
const code = [line('const LIB2 = '), line('const LIB = '), cut('const ZONES = [', '\nconst ZLABEL'), line('const LIBZ = '), cut('const ZRULES = ', '\nfunction guessZone'), fn('function guessZone('), line('const zoneOf = '),
  cut('const BIG_MUSCLES', '\nfunction weekSetsPerMuscle'), fn('function guessMuscle('), line('const musSuspect = ')].join('\n');
const ctx = { Date: FD, fmt: (v, d) => v.toFixed(d).replace('.', ','), esc: s => s, state: null };
vm.createContext(ctx);
vm.runInContext(code + `\n;function findEx(id) { for (const d of state.days) for (const e of d.exercises) if (e.id === id) return e; return null; }
globalThis.A = { muscleLoad, readiness, hrsTxt, dayRd, rdState, guessMuscle, legFold: typeof legFold === 'function' ? legFold : null, recOf: typeof recOf === 'function' ? recOf : null, musSuspect: typeof musSuspect === 'function' ? musSuspect : null };`, ctx);
const A = ctx.A;

let fail = 0;
const ok = (name, cond, got) => { if (cond) console.log('  ok  ' + name); else { fail++; console.log('  FAIL ' + name + (got !== undefined ? ' → ' + JSON.stringify(got) : '')); } };

const ex = (id, name, muscle, sets = 3) => ({ id, name, muscle, sets });
const back = { id: 'd1', name: 'Lưng', exercises: [ex('a', 'Kéo xô (Lat pulldown)', 'Lưng', 4), ex('b', 'Chèo cáp ngồi (Seated cable row)', 'Lưng', 4), ex('c', 'Chèo tạ đơn (Dumbbell row)', 'Lưng', 4), ex('d', 'Cuốn tạ đơn (Dumbbell curl)', 'Tay trước')] };
const legs = { id: 'd2', name: 'Chân', exercises: [ex('e', 'Squat', 'Đùi trước'), ex('f', 'Đạp đùi (Leg press)', 'Đùi trước'), ex('g', 'Deadlift', 'Lưng'), ex('h', 'Móc đùi nằm (Lying leg curl)', 'Đùi sau'), ex('i', 'Nhón bắp chân đứng (Standing calf raise)', 'Bắp chân')] };
const ent = (e, n = e.sets) => ({ exId: e.id, name: e.name, muscle: e.muscle, sets: Array(n).fill({ kg: 50, reps: 10 }) });
const sess = (at, day) => ({ finishedAt: Date.parse(at), entries: day.exercises.map(e => ent(e)) });
ctx.state = { days: [back, legs], sessions: [sess('2026-11-29T19:00:00+07:00', back), sess('2026-12-01T14:00:00+07:00', legs)] };

console.log('Độ hồi phục — BR-49');
const last = A.muscleLoad();
const rL = A.readiness('Lưng', last);
ok('BR-49.1 tập lưng 29/11, chân có Deadlift 01/12 → Lưng sẵn sàng (không còn "2 ngày")', rL.r >= 0.95, rL);
ok('BR-49.1 Deadlift giữ Đùi sau (còn 46 giờ)', A.readiness('Đùi sau', last).left === 46, A.readiness('Đùi sau', last));
ok('BR-49.1 Deadlift giữ Mông', A.readiness('Mông', last).left === 46, A.readiness('Mông', last));
ok('BR-49.1 thẻ ngày Lưng: Sẵn sàng', (A.dayRd(back, last) || {}).k === 'ok', A.dayRd(back, last));
ok('BR-49.1 bài chèo/kéo xô vẫn giữ nhóm Lưng', (() => { ctx.state.sessions.push(sess('2026-12-02T08:00:00+07:00', back)); const r = A.readiness('Lưng', A.muscleLoad()); ctx.state.sessions.pop(); return r.left === 64; })());
ok('BR-49.1 có hàm recOf', !!A.recOf);
if (A.recOf) {
  ok('recOf Deadlift → Đùi sau + Mông', A.recOf(legs.exercises[2]).join() === 'Đùi sau,Mông', A.recOf(legs.exercises[2]));
  ok('recOf Duỗi lưng (bài tự đặt, không có trong giáo án) → Đùi sau + Mông', A.recOf({ exId: '~x', name: 'Duỗi lưng ghế 45 độ', muscle: 'Lưng' }).join() === 'Đùi sau,Mông');
  ok('recOf Kéo xô → Lưng', A.recOf(back.exercises[0]).join() === 'Lưng');
  ok('recOf Squat → Đùi trước', A.recOf(legs.exercises[0]).join() === 'Đùi trước');
}

ok('BR-49.2 có hàm legFold', !!A.legFold);
if (A.legFold) {
  const ms = ['Lưng', 'Đùi trước', 'Đùi sau', 'Mông', 'Bắp chân', 'Tay trước'];
  const f = A.legFold(ms.map(m => [m, A.readiness(m, last)]));
  const chan = f.find(x => x[0] === 'Chân');
  ok('BR-49.2 gộp các nhóm chân thành "Chân"', !!chan && !f.some(x => ['Đùi trước', 'Bắp chân'].includes(x[0])), f.map(x => x[0]));
  ok('BR-49.2 "Chân" lấy thời gian lâu nhất: còn 1,9 ngày (không phải 22 giờ của bắp chân)', chan && A.hrsTxt(chan[1].left) === '1,9 ngày', chan && A.hrsTxt(chan[1].left));
  ok('BR-49.2 giữ thứ tự: Chân đứng ở chỗ nhóm chân đầu tiên', f.map(x => x[0]).join() === 'Lưng,Chân,Tay trước', f.map(x => x[0]));
  ok('BR-49.2 chỉ 1 nhóm chân thì không gộp', A.legFold([['Bắp chân', { r: .5, left: 22 }], ['Vai', { r: 1, left: 0 }]]).map(x => x[0]).join() === 'Bắp chân,Vai');
}

console.log('Đoán nhóm cơ theo tên — BR-49.3');
for (const [n, m] of [['Leg curl máy', 'Đùi sau'], ['Calf raise', 'Bắp chân'], ['Lateral raise tạ đơn', 'Vai'], ['Kéo đùi máy', 'Đùi trước'], ['Romanian deadlift tạ đòn', 'Đùi sau'],
  ['Upright row', 'Vai'], ['Rear delt fly', 'Vai'], ['Cable pull-through', 'Mông'], ['Back extension', 'Lưng'], ['Hanging leg raise', 'Bụng'], ['Wrist curl', 'Cẳng tay'],
  ['Triceps kickback', 'Tay sau'], ['Glute kickback cáp', 'Mông'], ['Kéo xô máy Hammer', 'Lưng'], ['Đẩy ngực máy', 'Ngực'], ['Cuốn tạ đòn', 'Tay trước'], ['Squat tạ đòn', 'Đùi trước'], ['Nhún vai tạ đòn', 'Lưng']])
  ok(`"${n}" → ${m}`, A.guessMuscle(n) === m, A.guessMuscle(n));

console.log('Nghi gán nhầm nhóm cơ — BR-49.4');
ok('có hàm musSuspect', !!A.musSuspect);
if (A.musSuspect) {
  ok('bài tự đặt "Leg curl máy" đang gán Tay trước → nghi', A.musSuspect({ name: 'Leg curl máy', muscle: 'Tay trước' }));
  ok('đã gán đúng Đùi sau → không nghi', !A.musSuspect({ name: 'Leg curl máy', muscle: 'Đùi sau' }));
  ok('anh đã chọn (zone null) → không nghi', !A.musSuspect({ name: 'Leg curl máy', muscle: 'Tay trước', zone: null }));
  ok('đã chọn vùng cơ → không nghi', !A.musSuspect({ name: 'Leg curl máy', muscle: 'Tay trước', zone: 'Bắp tay trước' }));
  ok('bài thư viện → không nghi', !A.musSuspect({ name: 'Deadlift', muscle: 'Lưng' }));
  ok('nhóm "Khác" không tính là nghi (đã có luồng riêng)', !A.musSuspect({ name: 'Leg curl máy', muscle: 'Khác' }));
  ok('tên không đoán được → không nghi', !A.musSuspect({ name: 'Bài số 7', muscle: 'Vai' }));
}

if (fail) { console.log(`FAIL: ${fail} kiểm tra đỏ`); process.exit(1); }
console.log('Tất cả xanh');
