// giao-an.goi-y: gợi ý giáo án theo ngày (số bài, dồn nhóm cơ chính). Hàm thuần.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const a = html.indexOf('const RULE_MIN'), b = html.indexOf('function variantsOf(', a);
if (a < 0 || b < a) throw new Error('Không tìm thấy khối gợi ý giáo án');
const A = vm.runInNewContext(html.slice(a, b) + '\n;({ planRules, ruleSig, ruleText, RULE_MIN, RULE_MAX, RULE_SAME })', {});

let fail = 0;
const ok = (name, cond, got) => { if (cond) console.log('  ok  ' + name); else { fail++; console.log('  FAIL ' + name + (got !== undefined ? ' → ' + JSON.stringify(got) : '')); } };
console.log('Gợi ý giáo án theo ngày — giao-an.goi-y');

const ex = (m, alts = []) => ({ muscle: m, alts });
const day = (id, list) => ({ id, name: id.toUpperCase(), exercises: list });
const kinds = d => A.planRules(d).map(r => r.kind + (r.muscle ? ':' + r.muscle : ''));

ok('ngưỡng 3 / 8 / 4', A.RULE_MIN === 3 && A.RULE_MAX === 8 && A.RULE_SAME === 4);
ok('giao-an.goi-y.it-bai · 2 bài → buổi hơi ít', kinds(day('a', [ex('Ngực'), ex('Lưng')])).join() === 'it', kinds(day('a', [ex('Ngực'), ex('Lưng')])));
ok('giao-an.goi-y.hai-ba-bai-cung-nhom-on · 3 bài khác nhóm → không nhắc', kinds(day('a', [ex('Ngực'), ex('Lưng'), ex('Vai')])).length === 0);
ok('giao-an.goi-y.nhieu-bai · 9 bài → buổi dài', kinds(day('a', ['Ngực', 'Lưng', 'Vai', 'Tay trước', 'Tay sau', 'Đùi trước', 'Đùi sau', 'Mông', 'Bụng'].map(m => ex(m)))).join() === 'nhieu');
ok('8 bài khác nhóm → không nhắc', kinds(day('a', ['Ngực', 'Lưng', 'Vai', 'Tay trước', 'Tay sau', 'Đùi trước', 'Đùi sau', 'Mông'].map(m => ex(m)))).length === 0);
ok('giao-an.goi-y.don-nhom-co · 4 bài cùng nhóm Ngực → dồn nhóm', kinds(day('a', [ex('Ngực'), ex('Ngực'), ex('Ngực'), ex('Ngực'), ex('Vai')])).join() === 'don-nhom:Ngực');
ok('giao-an.goi-y.hai-ba-bai-cung-nhom-on · 3 bài cùng nhóm trong 5 bài → không nhắc', kinds(day('a', [ex('Ngực'), ex('Ngực'), ex('Ngực'), ex('Vai'), ex('Lưng')])).length === 0);
ok('giao-an.goi-y.bai-thay-the-khong-tinh · 6 bài chính mỗi bài 2 bài thay thế → không "buổi dài"', kinds(day('a', ['Ngực', 'Lưng', 'Vai', 'Tay trước', 'Tay sau', 'Đùi trước'].map(m => ex(m, [ex(m), ex(m)])))).length === 0);
ok('ngày chưa có bài không bị nhắc', kinds(day('a', [])).length === 0);
ok('nhóm "Khác" không tính dồn nhóm', !kinds(day('a', [ex('Khác'), ex('Khác'), ex('Khác'), ex('Khác'), ex('Vai')])).some(k => k.startsWith('don-nhom')));
const D = [day('d1', [ex('Ngực'), ex('Lưng')]), day('d2', ['Ngực', 'Lưng', 'Vai'].map(m => ex(m)))];
ok('chữ ký ổn định khi đổi thứ tự ngày', A.ruleSig(D) === A.ruleSig([...D].reverse()) && A.ruleSig(D) === 'd1:it');
ok('giáo án không sai luật → chữ ký rỗng', A.ruleSig([D[1]]) === '');
ok('thêm bộ gợi ý mới thì chữ ký đổi', A.ruleSig([...D, day('d3', [ex('Ngực')])]) !== A.ruleSig(D));
const [t, p] = A.ruleText(A.planRules(D[0])[0], D[0]);
ok('lời nhắc có tên ngày và số bài', /D1/.test(t) && /2 bài/.test(t) && /3 bài/.test(p));
if (fail) { console.log('FAIL: ' + fail); process.exit(1); }
