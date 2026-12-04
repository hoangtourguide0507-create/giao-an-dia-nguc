// giao-an.vai.*: chỉ máy HLV sửa giáo án; máy HV và máy chưa vai bị khoá. Hàm thuần.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const line = start => { const a = html.indexOf(start); if (a < 0) throw new Error('Không tìm thấy: ' + start); return html.slice(a, html.indexOf('\n', a)); };
const code = [line('function hubRole()'), line('const planLocked = '), line('const ASK_GAP'), line('const askInfo = '), line('const askHtml = '), line('const waitPlanHtml = ')].join('\n');
const run = sync => vm.runInNewContext(code + '\n;({ lock: planLocked(), wait: waitPlanHtml() })', { state: { settings: { sync } }, Date, hhmm: () => '09:00' });

let fail = 0;
const ok = (name, cond, got) => { if (cond) console.log('  ok  ' + name); else { fail++; console.log('  FAIL ' + name + (got !== undefined ? ' → ' + JSON.stringify(got) : '')); } };
console.log('Khoá giáo án theo vai — giao-an.vai');

const khong = run(undefined), hv = run({ dk: 'd', i: 'x', ten: 'An' }), hlv = run({ hk: 'k' });
ok('giao-an.vai.khong-vai-sua-duoc · máy chưa vai bị khoá giáo án', khong.lock === true, khong.lock);
ok('giao-an.vai.hv-cho-giao-an · máy HV bị khoá giáo án', hv.lock === true, hv.lock);
ok('giao-an.vai.hlv-van-sua · máy HLV sửa được giáo án', hlv.lock === false, hlv.lock);
ok('giao-an.vai.khong-vai-sua-duoc · màn chờ của máy chưa vai có nút quét QR', khong.wait.includes('data-act="qr-scan"'));
ok('giao-an.vai.hv-cho-giao-an · màn chờ của máy HV không có nút quét QR', !hv.wait.includes('data-act="qr-scan"'));
ok('giao-an.nhac-hlv.hv-bam-nut · màn chờ của máy HV có nút nhắc HLV, máy chưa vai không có', hv.wait.includes('data-act="ask-plan"') && !khong.wait.includes('data-act="ask-plan"'));
ok('giao-an.vai.hv-cho-giao-an · cả hai màn chờ ghi "Chờ HLV gửi giáo án"', khong.wait.includes('Chờ HLV gửi giáo án') && hv.wait.includes('Chờ HLV gửi giáo án'));

if (fail) { console.log('FAIL: ' + fail); process.exit(1); }
