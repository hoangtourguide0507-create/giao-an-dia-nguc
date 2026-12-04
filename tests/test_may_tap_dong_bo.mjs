// phuong-phap-tap.dong-bo / phuong-phap-tap.may: gộp máy tập và lựa chọn máy từ máy chủ. Hàm thuần.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const fn = name => { const a = html.indexOf(name); if (a < 0) throw new Error('Không tìm thấy: ' + name); const b = html.indexOf('\n}', a); return html.slice(a, b + 2); };
const line = start => { const a = html.indexOf(start); if (a < 0) throw new Error('Không tìm thấy: ' + start); return html.slice(a, html.indexOf('\n', a)); };
const code = [line('const validRungs'), line('const cStr = '), line('const ctMayD'), line('const ctPickD'), fn('function ctApplyMay(')].join('\n');
const strHash = s => String(s.length) + ':' + s.slice(0, 12);
const mk = st => vm.runInNewContext(code + '\n;({ ctApplyMay, ctMayD, ctPickD })', { ctBox: s => { s.sync = s.sync || {}; return s.sync.ct = s.sync.ct || { sent: {}, gone: {} }; }, strHash, st });

let fail = 0;
const ok = (name, cond, got) => { if (cond) console.log('  ok  ' + name); else { fail++; console.log('  FAIL ' + name + (got !== undefined ? ' → ' + JSON.stringify(got) : '')); } };
console.log('Máy tập đồng bộ — phuong-phap-tap.dong-bo');

const rec = (k, id, t, d, xoa = 0) => ({ k, id, t, d: JSON.stringify(d), xoa });
const A = mk({});
{ const st = {}; const r = A.ctApplyMay(st, rec('may@hv', 'm1', 100, { name: 'Leg press', kind: 'may', mode: 'bang', rungs: [10, 20, 30] }), true);
  ok('phuong-phap-tap.dong-bo.resync-may-moi · nhận máy mới vào máy học viên', r && st.machines.length === 1 && st.machines[0].name === 'Leg press' && st.machines[0].u === 100);
  ok('máy học viên đánh dấu đã gửi để không gửi lại', st.sync.ct.sent['m:m1'] === strHash(A.ctMayD(st.machines[0])));
  ok('bản cũ hơn không ghi đè', A.ctApplyMay(st, rec('may@hv', 'm1', 50, { name: 'Cũ', kind: 'may', mode: 'tu-do' }), true) === false && st.machines[0].name === 'Leg press');
  ok('bản mới hơn ghi đè', A.ctApplyMay(st, rec('may@hv', 'm1', 200, { name: 'Leg press B', kind: 'may', mode: 'tu-do' }), true) && st.machines[0].name === 'Leg press B' && st.machines[0].mode === 'tu-do');
  ok('phuong-phap-tap.bang.khong-hop-le · bảng sai từ máy chủ bị bỏ', A.ctApplyMay(st, rec('may@hv', 'm2', 300, { name: 'Hỏng', kind: 'may', mode: 'bang', rungs: [5, 5, 0] }), true) === false && st.machines.length === 1);
  A.ctApplyMay(st, rec('may-chon@hv', 'may-chon', 400, { b1: 'm1', b2: 'm1', b3: 'm9' }), true);
  ok('nhận lựa chọn máy', st.machinePick.b1 === 'm1' && st.machinePickU === 400);
  ok('lựa chọn cũ hơn không ghi đè', A.ctApplyMay(st, rec('may-chon@hv', 'may-chon', 300, { b1: 'm9' }), true) === false && st.machinePick.b1 === 'm1');
  ok('phuong-phap-tap.may.xoa-may-dang-chon · xoá máy dọn lựa chọn trỏ tới nó', A.ctApplyMay(st, rec('may@hv', 'm1', 500, {}, 1), true) && st.machines.length === 0 && !st.machinePick.b1 && !st.machinePick.b2 && st.machinePick.b3 === 'm9', st.machinePick);
}
{ const st = { sync: { ct: { sent: {}, gone: { 'm:m1': 600 } } } };
  ok('máy học viên đã xoá máy thì bản cũ từ máy chủ không sống lại', A.ctApplyMay(st, rec('may@hv', 'm1', 550, { name: 'X', kind: 'may', mode: 'tu-do' }), true) === false && !(st.machines || []).length);
}
{ const st = {}; A.ctApplyMay(st, rec('may@hv', 'm1', 100, { name: 'Leg press', kind: 'may', mode: 'tu-do' }), false);
  ok('phuong-phap-tap.dong-bo.hlv-chi-doc · máy HLV nhận máy của học viên (không own)', st.machines.length === 1 && !st.sync.ct.sent['m:m1']);
}
{ const st = {}; const big = {}; for (let i = 0; i < 300; i++) big['b' + i] = 'm1';
  A.ctApplyMay(st, rec('may-chon@hv', 'may-chon', 10, big), true);
  ok('lựa chọn quá nhiều bị cắt 200', Object.keys(st.machinePick).length === 200);
}
if (fail) { console.log('FAIL: ' + fail); process.exit(1); }
