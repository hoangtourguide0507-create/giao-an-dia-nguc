// goi-y-ta: tăng theo rep là cách duy nhất (change remove-ke-hoach-tuan). Hàm thuần + bước chuyển dữ liệu cũ mig32.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const fn = name => { const a = html.indexOf(name); if (a < 0) return ''; const b = html.indexOf('\n}', a); return html.slice(a, b + 2); };
const line = start => { const a = html.indexOf(start); return a < 0 ? '' : html.slice(a, html.indexOf('\n', a)); };
const code = [line('const r2 = '), line('const isDb = '), line('const DB_RUNGS'), line('const validRungs'), line('const machineOf'), fn('function rungsOf('), line('function snapRung'), line('const nextRung'), line('const prevRung'), line('const rnd = '), line('function roundStep('), fn('function incFor('),
  line('const wt = '), line('const repsAt = '), line('const downKg = '), fn('function suggestDouble('), line('function mig32(')].join('\n');
const A = vm.runInNewContext(code + `\n;({ suggestDouble: typeof suggestDouble === 'function' ? suggestDouble : null, mig32: typeof mig32 === 'function' ? mig32 : null })`,
  { state: { settings: {}, machines: [], machinePick: {} }, fmt: v => String(v).replace('.', ',') });

let fail = 0;
const ok = (name, cond, got) => { if (cond) console.log('  ok  ' + name); else { fail++; console.log('  FAIL ' + name + (got !== undefined ? ' → ' + JSON.stringify(got) : '')); } };
const ex = { id: 'b', name: 'Đẩy ngực tạ đòn', type: 'upper', step: 2.5, sets: 3, repMin: 8, repTarget: 10, repMax: 12 };
const ss = (date, kg, reps, ef) => ({ date, sets: reps.map(r => ({ kg, reps: r, ...(ef ? { ef } : {}) })) });
const S = H => A.suggestDouble(ex, H, Math.max(...H[0].sets.map(s => s.kg)));

console.log('Tăng theo rep — goi-y-ta.rep');
ok('có hàm suggestDouble', !!A.suggestDouble);
if (A.suggestDouble) {
  const up = S([ss('2026-12-03', 40, [12, 12, 12]), ss('2026-12-01', 40, [12, 12, 12])]);
  ok('goi-y-ta.rep.tang: 2 buổi liền mọi set 12 rep → TĂNG 42,5 kg', up.kind === 'up' && up.kg === 42.5, up);
  ok('goi-y-ta.rep.tang: rep về tối thiểu 8', up.reps.every(r => r === 8), up.reps);
  ok('goi-y-ta.rep.khong-theo-tuan: 2 buổi cách 1 ngày vẫn tăng (không cổng 6 ngày)', S([ss('2026-12-02', 40, [12, 12, 12]), ss('2026-12-01', 40, [12, 12, 12])]).kind === 'up');
  const al = S([ss('2026-12-03', 40, [12, 12, 12]), ss('2026-12-01', 40, [11, 10, 10])]);
  ok('goi-y-ta.rep.sap-tang: 1 buổi đạt 12 → SẮP TĂNG, giữ 40', al.kind === 'almost' && al.kg === 40, al);
  const h10 = S([ss('2026-12-08', 40, [10, 10, 10]), ss('2026-12-01', 40, [10, 10, 10])]);
  ok('goi-y-ta.rep.chua-du-rep: 3×10 hai tuần liền (rep tối đa 12) → không tăng', h10.kind !== 'up' && h10.kg === 40, h10);
  const hold = S([ss('2026-12-03', 40, [9, 9, 8]), ss('2026-12-01', 40, [8, 8, 8])]);
  ok('goi-y-ta.rep.giu: chưa đạt → GIỮ, mục tiêu +1 rep mỗi set', hold.kind === 'hold' && hold.reps.join() === '10,10,9', hold);
  const hf = S([ss('2026-12-03', 40, [12, 12, 12], 'f'), ss('2026-12-01', 40, [12, 12, 12])]);
  ok('goi-y-ta.rep.hong: đủ 12 rep nhưng có set Hỏng → GIỮ thêm 1 buổi', hf.kind === 'hold' && hf.failHold === true && hf.kg === 40, hf);
  ok('lời gợi ý không hẹn theo tuần', !/tuần (này|sau) lên/i.test(up.text + al.text + hold.text), up.text);
}

console.log('Dữ liệu cũ — du-lieu-cu.mig32');
ok('có hàm mig32', !!A.mig32);
if (A.mig32) {
  const st = A.mig32({ settings: { progMode: 'linear' }, weekPlans: { '2026-11-30': { mode: 'focus', kg: { b: 42.5 }, at: 1 } }, wpSkip: '2026-11-23', sessions: [{ date: '2026-11-30', focus: 'Ngực', entries: [] }] });
  ok('du-lieu-cu.mig32.chuyen: progMode thành double', st.settings.progMode === 'double', st.settings);
  ok('du-lieu-cu.mig32.chuyen: bỏ weekPlans và wpSkip', !('weekPlans' in st) && !('wpSkip' in st), Object.keys(st));
  ok('du-lieu-cu.mig32.chuyen: giữ buổi cũ có focus', st.sessions.length === 1 && st.sessions[0].focus === 'Ngực');
  st.settings.progMode = 'x'; A.mig32(st);
  ok('du-lieu-cu.mig32.mot-lan: chạy lại không đổi gì', st.settings.progMode === 'x');
}

console.log('Đã gỡ — ke-hoach-tuan (REMOVED)');
for (const k of ['weekPlanSheet', 'wpBanner', 'wp-approve', 'function roadmap(', 'roadHtml', 'suggestLinear', 'Duyệt kế hoạch tuần', 'Lộ trình tăng tạ', 'Tuần này lên'])
  ok(`index.html không còn "${k}"`, !html.includes(k));

if (fail) { console.log(`FAIL: ${fail} kiểm tra đỏ`); process.exit(1); }
console.log('Tất cả xanh');
