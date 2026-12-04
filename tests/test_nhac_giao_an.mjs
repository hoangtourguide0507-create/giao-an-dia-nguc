// giao-an.nhac-hlv / sync.xin-giao-an / hlv.cho-giao-an: học viên nhắc HLV gửi giáo án (xin@hv). Logic thuần, không trình duyệt.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const a = html.indexOf('const ASK_GAP'), b = html.indexOf('/* ---------- BR-37: thông tin cơ thể');
if (a < 0 || b < a) throw new Error('Không tìm thấy khối lời nhắc xin giáo án');
const code = html.slice(a, b);

let fail = 0;
const ok = (name, cond, got) => { if (cond) console.log('  ok  ' + name); else { fail++; console.log('  FAIL ' + name + (got !== undefined ? ' → ' + JSON.stringify(got) : '')); } };
console.log('Học viên nhắc HLV gửi giáo án — xin@hv');

const mk = ({ role = 'hv', days = [], online = true, status = 200, settings = {} } = {}) => {
  const calls = []; let saves = 0;
  const ctx = { state: { days, settings: { sync: { i: 'lan-7k3f', ten: 'Lan' }, ...settings } }, navigator: { onLine: online }, Date, Number, Object,
    hubRole: () => role, save: () => { saves++; }, render: () => {}, hhmm: () => '09:00',
    hubCall: async (path, body) => { calls.push({ path, body }); if (status === 'throw') throw new Error('offline'); return { s: status, j: {} }; },
    profiles: { active: 'p1' }, profState: async () => null, LDB: {}, stateKey: x => x, clone: x => x, isHlv: () => false, ui: {}, loadCoach: () => {} };
  vm.createContext(ctx); vm.runInContext(code + '\n;this.fn = { askInfo, hubAskPlan, hubAskSend, planAskOpen, ASK_GAP };', ctx);
  return { ctx, calls, S: ctx.state.settings, fn: ctx.fn, saves: () => saves };
};
const H = 3600e3;

/* askInfo */
{ const { fn } = mk(), now = 1e12;
  ok('giao-an.nhac-hlv.khoa-12-gio · chưa nhắc thì không khoá', fn.askInfo({}, now).locked === false);
  ok('giao-an.nhac-hlv.khoa-12-gio · nhắc cách 3 giờ thì khoá', fn.askInfo({ askAt: now - 3 * H }, now).locked === true);
  ok('giao-an.nhac-hlv.khoa-12-gio · nhắc cách 12 giờ thì mở lại', fn.askInfo({ askAt: now - 12 * H }, now).locked === false);
}
/* bấm nút khi online */
{ const m = mk(); await m.fn.hubAskPlan();
  ok('giao-an.nhac-hlv.hv-bam-nut · gửi xin@hv id "xin" lên /s/ghi', m.calls.length === 1 && m.calls[0].path === '/s/ghi' && m.calls[0].body.recs[0].k === 'xin@hv' && m.calls[0].body.recs[0].id === 'xin' && m.calls[0].body.hv === 'lan-7k3f', m.calls);
  ok('giao-an.nhac-hlv.hv-bam-nut · thông báo ghi tên học viên', /Lan đang chờ giáo án/.test(m.calls[0].body.ev.title));
  ok('giao-an.nhac-hlv.hv-bam-nut · gửi xong thì hết chờ gửi', !m.S.askPending && m.S.askAt > 0);
  await m.fn.hubAskPlan();
  ok('giao-an.nhac-hlv.khoa-12-gio · bấm lại trong 12 giờ không gửi thêm', m.calls.length === 1, m.calls.length);
}
/* mất mạng */
{ const m = mk({ online: false }); await m.fn.hubAskPlan();
  ok('giao-an.nhac-hlv.mat-mang · offline: giữ lời nhắc, không gọi máy chủ', m.calls.length === 0 && m.S.askPending === 1);
  m.ctx.navigator.onLine = true; await m.fn.hubAskSend();
  ok('sync.xin-giao-an.offline · có mạng lại thì gửi và xoá chờ gửi', m.calls.length === 1 && !m.S.askPending, m.calls.length);
}
/* máy chủ cũ / lỗi */
{ const m = mk({ status: 400 }); await m.fn.hubAskPlan();
  ok('sync.xin-giao-an.may-chu-cu · máy chủ từ chối: giữ lời nhắc, không ném lỗi', m.S.askPending === 1);
  const t = mk({ status: 'throw' }); await t.fn.hubAskPlan();
  ok('sync.xin-giao-an.may-chu-cu · lỗi mạng: giữ lời nhắc, không ném lỗi', t.S.askPending === 1);
}
/* có giáo án / không có vai / quá cũ */
{ const m = mk({ days: [{ id: 'd1' }] }); await m.fn.hubAskPlan();
  ok('giao-an.nhac-hlv.co-giao-an-het-nut · đã có giáo án thì không gửi', m.calls.length === 0 && !m.S.askAt);
  const n = mk({ settings: { askAt: Date.now() - H, askPending: 1 }, days: [{ id: 'd1' }] }); await n.fn.hubAskSend();
  ok('giao-an.nhac-hlv.co-giao-an-het-nut · lời nhắc đang chờ bị bỏ khi giáo án đã về', n.calls.length === 0 && !n.S.askPending);
  const v = mk({ role: '' }); await v.fn.hubAskPlan();
  ok('giao-an.nhac-hlv.may-chua-vai-khong-nut · máy chưa vai không gửi gì', v.calls.length === 0 && !v.S.askAt);
  const o = mk({ settings: { askAt: Date.now() - 4 * 24 * H, askPending: 1 } }); await o.fn.hubAskSend();
  ok('sync.xin-giao-an.offline · lời nhắc chờ quá 3 ngày thì bỏ', o.calls.length === 0 && !o.S.askPending);
}
/* mục Việc cần làm của HLV */
{ const { ctx, fn } = mk({ role: 'hlv' }); ctx.state.settings.sync = { map: { 'lan-7k3f': 'p2' }, planAt: {} };
  ok('hlv.cho-giao-an.hien-muc · có nhắc, chưa có ngày tập → hiện', fn.planAskOpen('p2', { ask: 100, nDays: 0 }) === true);
  ok('hlv.cho-giao-an.hien-muc · không có lời nhắc → không hiện', fn.planAskOpen('p2', { ask: 0, nDays: 0 }) === false);
  ctx.state.settings.sync.planAt['lan-7k3f'] = 200;
  ok('hlv.cho-giao-an.gui-xong-het-muc · đã gửi giáo án có ngày sau lúc nhắc → hết', fn.planAskOpen('p2', { ask: 100, nDays: 3 }) === false);
  ok('hlv.cho-giao-an.hien-muc · giáo án trống dù đã gửi → vẫn hiện', fn.planAskOpen('p2', { ask: 100, nDays: 0 }) === true);
  ctx.state.settings.sync.planAt['lan-7k3f'] = 50;
  ok('hlv.cho-giao-an.hien-muc · giáo án gửi trước lúc nhắc → vẫn hiện', fn.planAskOpen('p2', { ask: 100, nDays: 3 }) === true);
}
if (fail) { console.log('FAIL: ' + fail); process.exit(1); }
