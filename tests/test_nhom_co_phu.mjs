// giao-an.nhom-co: nhóm cơ chính và phụ của bài. Hàm thuần, trích đoạn "Vùng cơ" từ index.html rồi chạy trong vm.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const pick = (from, to) => { const a = html.indexOf(from), b = html.indexOf(to, a); if (a < 0 || b < 0) throw new Error('Không tìm thấy: ' + from); return html.slice(a, b); };
const line = start => { const a = html.indexOf(start); if (a < 0) throw new Error('Không tìm thấy: ' + start); return html.slice(a, html.indexOf('\n', a)); };
const code = [line('const MUSCLES = '), pick('const LIB2 = ', 'const LIB = '), 'const LIB = LIB2.map(x => [x[0], x[4], x[2]]);', pick('/* ===== Vùng cơ: nhóm lớn', '/* video hướng dẫn */')].join('\n');
const A = vm.runInNewContext(code + '\n;({ secGroups, secOf, zoneOf, dayLoad })', {});

let fail = 0;
const ok = (name, cond, got) => { if (cond) console.log('  ok  ' + name); else { fail++; console.log('  FAIL ' + name + (got !== undefined ? ' → ' + JSON.stringify(got) : '')); } };
console.log('Nhóm cơ chính và phụ — giao-an.nhom-co');

const bench = { name: 'Đẩy ngực tạ đòn (Bench press)', muscle: 'Ngực', zone: 'Ngực giữa', type: 'upper', sets: 3 };
ok('giao-an.nhom-co.tu-dien-thu-vien · bench: phụ suy ra Vai, Tay sau', JSON.stringify(A.secGroups(bench)) === JSON.stringify(['Vai', 'Tay sau']), A.secGroups(bench));
ok('giao-an.nhom-co.bai-cu-suy-ra · bài cũ không có sec không bị ghi lại', !('sec' in bench) && A.secGroups(bench).length === 2);
ok('giao-an.nhom-co.hlv-sua-phu · sec HLV lưu thắng giá trị suy ra', JSON.stringify(A.secGroups({ ...bench, sec: ['Tay sau', 'Bụng'] })) === JSON.stringify(['Tay sau', 'Bụng']), A.secGroups({ ...bench, sec: ['Tay sau', 'Bụng'] }));
ok('giao-an.nhom-co.hlv-sua-phu · sec rỗng nghĩa là không có nhóm phụ', A.secGroups({ ...bench, sec: [] }).length === 0);
ok('nhóm phụ không trùng nhóm chính', !A.secGroups({ ...bench, sec: ['Ngực', 'Vai'] }).includes('Ngực'));
ok('tối đa 3 nhóm phụ', A.secGroups({ ...bench, sec: ['Vai', 'Tay sau', 'Bụng', 'Lưng', 'Đùi trước'] }).length === 3);
ok('bỏ nhóm lạ và "Khác"', A.secGroups({ ...bench, sec: ['Khác', 'Xyz', 'Vai'] }).join() === 'Vai');
ok('bài cô lập không có nhóm phụ suy ra', A.secGroups({ ...bench, type: 'iso' }).length === 0);
ok('bài không vùng cơ không lỗi', Array.isArray(A.secGroups({ name: 'Bài lạ', muscle: 'Khác', zone: null, type: 'upper' })));
ok('không đối tượng không lỗi', A.secGroups(null).length === 0);
const L = A.dayLoad([bench]);
ok('giao-an.nhom-co.mo-du-lieu-cu · set quy đổi không đổi: vùng chính 3 set, vùng phụ 1,5', L['Ngực giữa'] && L['Ngực giữa'].d === 3 && L['Vai trước'] && L['Vai trước'].s === 1.5, L);

if (fail) { console.log('FAIL: ' + fail); process.exit(1); }
