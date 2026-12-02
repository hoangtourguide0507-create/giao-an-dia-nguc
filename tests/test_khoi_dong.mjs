// BR-50 (PA-62) Set khởi động: tính vào tổng tạ, bấm ✓ thì đếm ngược vào set khởi động tiếp / set chính. Hàm thuần.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const fn = name => { const a = html.indexOf(name); if (a < 0) return ''; const b = html.indexOf('\n}', a); return html.slice(a, b + 2); };
const line = start => { const a = html.indexOf(start); return a < 0 ? '' : html.slice(a, html.indexOf('\n', a)); };
const code = [line('const mul = '), line('const WARM_REST = '), line('const wuVol = '), fn('function wuOf('), fn('function warmRestMsg('), fn('function sessStats(')].join('\n');
const ctx = { fmt: (v, d = 1) => String(+(+v).toFixed(d)).replace('.', ',') };
vm.createContext(ctx);
vm.runInContext(code + `\n;globalThis.A = { sessStats, wuOf: typeof wuOf === 'function' ? wuOf : null, warmRestMsg: typeof warmRestMsg === 'function' ? warmRestMsg : null, WARM_REST: typeof WARM_REST === 'number' ? WARM_REST : null };`, ctx);
const A = ctx.A;

let fail = 0;
const ok = (name, cond, got) => { if (cond) console.log('  ok  ' + name); else { fail++; console.log('  FAIL ' + name + (got !== undefined ? ' → ' + JSON.stringify(got) : '')); } };

console.log('Tổng tạ gồm set khởi động — BR-50.1');
const en = { name: 'Squat', muscle: 'Đùi trước', sets: [{ kg: 60, reps: 10 }, { kg: 60, reps: 10 }], drop: null, wu: [{ kg: 30, reps: 10 }, { kg: 45, reps: 5 }] };
const st = A.sessStats({ entries: [en] });
ok('tổng tạ = set chính 1200 + khởi động 525 = 1725 kg', st.vol === 1725, st.vol);
ok('số set không đổi (khởi động không tính là set)', st.sets === 2, st.sets);
const st2 = A.sessStats({ entries: [{ ...en, each: true, name: 'Đẩy ngực tạ đơn' }] });
ok('tạ đơn tính 2 tay cả set khởi động', st2.vol === 3450, st2.vol);
ok('máy trợ lực: khởi động cũng không tính tạ', A.sessStats({ entries: [{ ...en, name: 'Hít xà máy hỗ trợ' }] }).vol === 0);
ok('buổi cũ không có khởi động vẫn tính như trước', A.sessStats({ entries: [{ ...en, wu: undefined }] }).vol === 1200);

console.log('Lưu set khởi động đã bấm — BR-50.1');
ok('có hàm wuOf', !!A.wuOf);
if (A.wuOf) {
  ok('lấy các set khởi động đã bấm, bỏ ô chưa bấm', JSON.stringify(A.wuOf({ warm: [{ kg: 30, reps: 10 }, null, { kg: 50, reps: 2 }] })) === '[{"kg":30,"reps":10},{"kg":50,"reps":2}]', A.wuOf({ warm: [{ kg: 30, reps: 10 }, null, { kg: 50, reps: 2 }] }));
  ok('dữ liệu cũ (true) không có kg → bỏ', JSON.stringify(A.wuOf({ warm: [true, false] })) === '[]');
  ok('buổi mở lại, chưa bấm lại khởi động → giữ khởi động đã lưu', JSON.stringify(A.wuOf({ warm: [], wu: [{ kg: 20, reps: 12 }] })) === '[{"kg":20,"reps":12}]');
}

console.log('Đếm ngược sau set khởi động — BR-50.2');
ok('WARM_REST = 60 giây', A.WARM_REST === 60, A.WARM_REST);
ok('có hàm warmRestMsg', !!A.warmRestMsg);
if (A.warmRestMsg) {
  const ws = [{ kg: 30, reps: 10 }, { kg: 45, reps: 5 }, { kg: 50, reps: 2 }];
  const e1 = { name: 'Squat (Back squat)', sets: [{ kg: 60, reps: 10 }, { kg: 60, reps: 10 }], warm: [{ kg: 30, reps: 10 }] };
  const m1 = A.warmRestMsg(e1, ws);
  ok('còn set khởi động → "Vào set khởi động tiếp: 45 kg × 5"', m1 && m1.body === 'Vào set khởi động tiếp: 45 kg × 5', m1);
  const e2 = { ...e1, warm: [{ kg: 30, reps: 10 }, { kg: 45, reps: 5 }, { kg: 50, reps: 2 }] };
  const m2 = A.warmRestMsg(e2, ws);
  ok('khởi động xong → "Vào set chính: Squat · set 1 · 60 kg × 10"', m2 && m2.body === 'Vào set chính: Squat · set 1 · 60 kg × 10', m2);
  ok('nút báo thức ghi "Vào set chính"', m2 && m2.btn === 'Vào set chính', m2);
  ok('bấm bỏ qua bậc giữa → vẫn nhắc bậc còn thiếu', (A.warmRestMsg({ ...e1, warm: [{ kg: 30, reps: 10 }, null, { kg: 50, reps: 2 }] }, ws) || {}).body === 'Vào set khởi động tiếp: 45 kg × 5');
  ok('đã làm set chính rồi → không đếm ngược', A.warmRestMsg({ ...e2, sets: [{ kg: 60, reps: 10, done: true }] }, ws) === null);
  ok('set chính chưa nhập kg → không ghi số kg', (A.warmRestMsg({ ...e2, sets: [{ kg: null, reps: 10 }] }, ws) || {}).body === 'Vào set chính: Squat · set 1');
}

if (fail) { console.log(`FAIL: ${fail} kiểm tra đỏ`); process.exit(1); }
console.log('Tất cả xanh');
