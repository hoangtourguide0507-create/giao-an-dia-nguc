// phuong-phap-tap.bang / phuong-phap-tap.goi-y: bảng khối lượng của máy, gợi ý tăng, khởi động, nhập tay. Hàm thuần.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const fn = name => { const a = html.indexOf(name); if (a < 0) throw new Error('Không tìm thấy: ' + name); const b = html.indexOf('\n}', a); return html.slice(a, b + 2); };
const line = start => { const a = html.indexOf(start); if (a < 0) throw new Error('Không tìm thấy: ' + start); return html.slice(a, html.indexOf('\n', a)); };
const code = [line('const r2 = '), line('const isDb = '), line('const DB_RUNGS'), line('const validRungs'), line('const machineOf'), fn('function rungsOf('), line('function snapRung'), line('const nextRung'), line('const prevRung'),
  line('const rnd = '), line('const downKg = '), line('const floorKg = '), line('function roundStep('), fn('function incFor('), fn('function warmSets(')].join('\n');
const mk = state => vm.runInNewContext(code + '\n;({ DB_RUNGS, validRungs, rungsOf, snapRung, nextRung, prevRung, rnd, downKg, floorKg, incFor, warmSets })', { state });
const A = mk({});

let fail = 0;
const ok = (name, cond, got) => { if (cond) console.log('  ok  ' + name); else { fail++; console.log('  FAIL ' + name + (got !== undefined ? ' → ' + JSON.stringify(got) : '')); } };
console.log('Bảng khối lượng của máy — phuong-phap-tap');

/* hợp lệ */
ok('phuong-phap-tap.bang.khong-hop-le · bảng rỗng', !A.validRungs([]));
ok('phuong-phap-tap.bang.khong-hop-le · mức 0', !A.validRungs([0, 5]));
ok('phuong-phap-tap.bang.khong-hop-le · mức âm', !A.validRungs([-5, 5]));
ok('phuong-phap-tap.bang.khong-hop-le · trùng hoặc không tăng dần', !A.validRungs([5, 5, 10]) && !A.validRungs([10, 5]));
ok('phuong-phap-tap.bang.khong-hop-le · hơn 60 mức', !A.validRungs(Array.from({ length: 61 }, (_, i) => i + 1)));
ok('bảng hợp lệ', A.validRungs([10, 15, 20]));
ok('phuong-phap-tap.bang.ta-tay-mac-dinh · 2,5 · 5 · 7,5 … 50', A.DB_RUNGS[0] === 2.5 && A.DB_RUNGS[1] === 5 && A.DB_RUNGS[2] === 7.5 && A.DB_RUNGS[19] === 50 && A.DB_RUNGS.length === 20);

/* làm tròn */
const R = [10, 15, 20, 25];
ok('snap về mức gần nhất', A.snapRung(R, 17) === 15 && A.snapRung(R, 18) === 20);
ok('hoà thì lấy mức thấp', A.snapRung(R, 12.5) === 10);
ok('dưới mức nhỏ nhất → mức nhỏ nhất', A.snapRung(R, 3) === 10);
ok('trên mức lớn nhất → mức lớn nhất', A.snapRung(R, 99) === 25);
ok('nextRung từ mức trên bảng', A.nextRung(R, 20) === 25 && A.nextRung(R, 17) === 20);
ok('nextRung vượt bảng thì cộng một nấc cuối', A.nextRung(R, 25) === 30);
ok('prevRung', A.prevRung(R, 20) === 15 && A.prevRung(R, 10) === 0 && A.prevRung(R, 17) === 15);

/* máy chọn cho bài */
const stack = { id: 'm1', name: 'Máy A', kind: 'may', mode: 'bang', rungs: [10, 15, 20, 25] };
const free = { id: 'm2', name: 'Đạp chân', kind: 'may', mode: 'tu-do' };
const exMay = { id: 'e1', name: 'Kéo xô máy', type: 'upper', step: 2.5, method: 'may' };
const sel = (m, ex) => mk({ machines: [m], machinePick: { [ex.id]: m.id } });
ok('phuong-phap-tap.bai.cu-khong-doi · bài cũ không phương pháp, không chọn máy → không bảng', A.rungsOf({ id: 'x', name: 'Cũ', step: 2 }) === null);
ok('phuong-phap-tap.bai.mac-dinh-tu-ten · bài tạ tay chưa chọn máy → bảng mặc định', A.rungsOf({ id: 'x', method: 'ta-tay' }) === A.DB_RUNGS);
ok('phuong-phap-tap.bang.tu-do · máy tự do → không bảng', sel(free, exMay).rungsOf(exMay) === null);
ok('bài máy chưa chọn máy → không bảng', A.rungsOf(exMay) === null);
ok('máy chọn có bảng → dùng bảng của máy', sel(stack, exMay).rungsOf(exMay) === stack.rungs);
ok('bảng của máy bị hỏng → bỏ qua, dùng nấc nhỏ', sel({ ...stack, rungs: [5, 5] }, exMay).rungsOf(exMay) === null);

/* tăng giảm */
const B = sel(stack, exMay);
ok('phuong-phap-tap.goi-y.tang-mot-muc · 20 kg → +5 (mức 25)', B.incFor(exMay, 20) === 5, B.incFor(exMay, 20));
ok('phuong-phap-tap.goi-y.nhap-tay-giu-nguyen · từ 17 kg tăng tới mức 20 (+3)', B.incFor(exMay, 17) === 3, B.incFor(exMay, 17));
ok('bảng cố định: giảm về mức trước', B.downKg(exMay, 20) === 15 && B.downKg(exMay, 10) === 0);
ok('bảng cố định: deload 90% làm tròn về mức (hoà thì mức thấp)', B.rnd(exMay, 25 * 0.9) === 20 && B.rnd(exMay, 20 * 0.9) === 20 && B.rnd(exMay, 0) === 0, [B.rnd(exMay, 22.5), B.rnd(exMay, 18)]);
ok('bảng cố định: floorKg làm tròn xuống mức', B.floorKg(exMay, 17) === 15 && B.floorKg(exMay, 5) === 0);
const exDb = { id: 'e2', name: 'Cuốn tạ đơn', type: 'iso', step: 2.5, each: true, method: 'ta-tay' };
ok('phuong-phap-tap.goi-y.tay-tu-do-nap-nho · tạ tay 10 kg/tay → +2,5 (12,5)', A.incFor(exDb, 10) === 2.5, A.incFor(exDb, 10));
ok('không bảng: giữ công thức cũ (chân 100 kg → +5)', A.incFor({ id: 'e3', name: 'Squat', type: 'lower', step: 2.5 }, 100) === 5);

/* khởi động */
const S2 = sel({ ...stack, rungs: [10, 15, 20, 25, 30, 35, 40] }, exMay);
const W = S2.warmSets(exMay, 40, 'full');
ok('phuong-phap-tap.goi-y.khoi-dong-theo-bang · set khởi động chỉ là mức trong bảng', W.length > 0 && W.every(w => [10, 15, 20, 25, 30, 35].includes(w.kg) && w.kg < 40), W);
const W2 = sel(stack, exMay).warmSets(exMay, 10, 'full');
ok('khởi động nhẹ hơn mức nhỏ nhất ghi "Nhẹ nhất"', W2.length === 1 && W2[0].light === true && W2[0].kg === 10, W2);
const W3 = A.warmSets({ id: 'e4', name: 'Squat', type: 'lower', step: 2.5 }, 60, 'full');
ok('phuong-phap-tap.bai.cu-khong-doi · bài không bảng: khởi động theo nấc như cũ', W3.length >= 2 && W3.every(w => w.kg % 2.5 === 0), W3);

if (fail) { console.log('FAIL: ' + fail); process.exit(1); }
