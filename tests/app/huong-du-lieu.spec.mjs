// BR-35 Hướng dữ liệu: giáo án (GA) HLV → HV; lịch sử tập (LST) HV → HLV; HLV tập trên hồ sơ của mình; HV không sửa GA.
import crypto from 'node:crypto';
import { test, expect, fakeCamera } from '../helpers/fixtures.mjs';
import { state, basicPlan, ex, day, session, TODAY, addDays } from '../helpers/data.mjs';

const hubQR = (hub, k = hub.hk) => 'GAH1.' + Buffer.from(JSON.stringify({ s: hub.url, k })).toString('base64url');
async function registerHlv(app, hub) {
  await app.tab('more'); await fakeCamera(app.page, hubQR(hub)); await app.click('qr-scan');
  await expect(app.toast()).toContainText('Đã đăng ký làm HLV');
}
async function autoCard(app, hub, pid) {
  let hvId = null;
  await expect.poll(async () => { const m = (await app.state()).settings.sync?.map || {}; hvId = Object.keys(m).find(k => m[k] === pid) || null; return !!hvId; }, { timeout: 15000 }).toBe(true);
  const k = crypto.createHmac('sha256', hub.hk).update(`gadn-hv:${hvId}:0`).digest('base64url').slice(0, 32);
  return 'GAV1.' + Buffer.from(JSON.stringify({ s: hub.url, i: hvId, k })).toString('base64url');
}
/* HLV (p1 = hồ sơ HLV, p2 = Lan) và máy học viên Lan nối bằng thẻ */
async function pair(app, hub, device, { hlvDays, hvDays = [], hvSessions = [] } = {}) {
  const P = basicPlan();
  await app.seed({ profiles: { active: 'p1', list: [{ id: 'p1', name: 'Tôi', color: 0 }, { id: 'p2', name: 'Lan', color: 1 }] }, states: { p1: state(), p2: state({ days: hlvDays ?? P.days }) } });
  await registerHlv(app, hub);
  const code = await autoCard(app, hub, 'p2'); await app.page.keyboard.press('Escape');
  const hv = await device();
  await hv.seed({ profiles: { active: 'p1', list: [{ id: 'p1', name: 'Lan', color: 0 }] }, states: { p1: state({ days: hvDays, sessions: hvSessions, settings: { pushServer: hub.url } }) } });
  await hv.tab('more'); await fakeCamera(hv.page, code); await hv.click('qr-scan');
  await expect(hv.toast()).toContainText('Đã nối với HLV · Lan');
  return { hv, P };
}
const hlvSeed = (app, p2) => app.seed({ profiles: { active: 'p1', list: [{ id: 'p1', name: 'Tôi', color: 0 }, { id: 'p2', name: 'Lan', color: 1 }] }, states: { p1: state(), p2 } });

test('BR-35.1 · HLV đang xem hồ sơ HV bấm Tập → chuyển về hồ sơ HLV; lịch sử HV không đổi', async ({ app, hub }) => {
  const P = basicPlan();
  await hlvSeed(app, state({ days: P.days, sessions: [session(P.chest, addDays(TODAY, -3), [[P.bench, [[40, 8]]]])] }));
  await registerHlv(app, hub);
  await expect.poll(async () => (await app.profiles()).list.some(p => p.id === 'sl:tu-tap'), { timeout: 15000 }).toBe(true);
  await app.page.evaluate(() => window.__sota.switchProfile('p2'));
  await expect.poll(async () => (await app.profiles()).active).toBe('p2');
  await app.page.locator('#nav-bar .fab').click();
  await expect.poll(async () => (await app.profiles()).active).toBe('sl:tu-tap');
  await expect(app.toast()).toContainText('Đã chuyển về hồ sơ HLV');
  expect((await app.idb('kv', 'state:p2')).sessions).toHaveLength(1);
});

test('BR-35.2 · hồ sơ HV trên máy HLV: không có Tập tiếp / Mở lại buổi đã xong hôm nay', async ({ app, hub }) => {
  const P = basicPlan();
  await hlvSeed(app, state({ days: P.days, sessions: [session(P.chest, TODAY, [[P.bench, [[40, 8]]]])] }));
  await registerHlv(app, hub);
  await app.page.evaluate(() => window.__sota.switchProfile('p2'));
  await app.tab('home');
  await expect(app.view()).toContainText('Hôm nay đã tập');
  await expect(app.act('reopen-session')).toHaveCount(0);
  await app.act('open-session').first().click();
  await expect(app.act('reopen-session')).toHaveCount(0);
});

test('BR-35.3 · máy HV không có nút sửa giáo án; sửa bài chỉ còn mức tạ; máy không vai vẫn sửa được', async ({ app, hub, device }) => {
  const { hv, P } = await pair(app, hub, device, { hvDays: [] });
  await expect.poll(async () => (await hv.state()).days.length, { timeout: 15000 }).toBe(P.days.length);
  await hv.tab('plan');
  for (const a of ['add-day', 'rename-day', 'del-day', 'move-ex', 'add-ex', 'add-alt', 'lib-open', 'prof-copy']) {
    const n = await hv.act(a).count();
    if (n) await expect(hv.act(a).first()).toBeHidden();
  }
  await hv.act('toggle-day').first().click();
  await hv.act('edit-ex').first().click();
  await expect(hv.page.locator('#f-cur')).toBeVisible();
  await expect(hv.page.locator('#f-name')).toHaveCount(0);
  await hv.page.locator('#f-cur').fill('47.5');
  await hv.click('save-kg');
  const e0 = (await hv.state()).days[0].exercises[0];
  expect(e0.currentKg).toBe(47.5);
  expect(e0.name).toBe(P.days[0].exercises[0].name);
});

test('giao-an.vai.khong-vai-sua-duoc · máy không có vai bị khoá giáo án, chỉ chờ hoặc xem giáo án HLV gửi', async ({ app }) => {
  const P = basicPlan();
  await app.seed({ state: state({ days: P.days }) });
  await app.tab('plan');
  await expect(app.act('add-day').first()).toBeHidden();
  await expect(app.act('tpl-open')).toHaveCount(0);
});

test('BR-35.4 · HV có giáo án riêng cũ → GA của HLV thay hẳn bản của HV', async ({ app, hub, device }) => {
  const own = day('Ngày riêng của HV', [ex('Bài riêng', { muscle: 'Tay trước' })]);
  const { hv, P } = await pair(app, hub, device, { hvDays: [own] });
  await expect.poll(async () => (await hv.state()).days.map(d => d.name), { timeout: 30000 }).toEqual(P.days.map(d => d.name));
  const st = await hv.state();
  expect(st.days.flatMap(d => d.exercises).map(e => e.name)).not.toContain('Bài riêng');
});

test('BR-35.5 · máy HV không gửi giáo án lên máy chủ (không có plan@hv)', async ({ app, hub, device }) => {
  const own = day('Ngày riêng', [ex('Bài riêng', { muscle: 'Tay trước' })]);
  const done = session(own, TODAY, [[own.exercises[0], [[10, 10]]]]);
  const { hv } = await pair(app, hub, device, { hvDays: [own], hvSessions: [done] });
  const { i, dk } = (await hv.state()).settings.sync;
  const doi = () => hub.req(`/s/doi?hv=${i}&since=0`, 'GET', null, `Bearer v.${i}.${dk}`);
  await expect.poll(async () => (await doi()).j.recs.filter(r => r.k.startsWith('buoi:')).length, { timeout: 20000 }).toBe(1);
  expect((await doi()).j.recs.find(r => r.k === 'plan@hv')).toBeUndefined();
});

test('BR-35.6 · planFromHistory: mỗi ngày trong lịch sử thành một ngày, mỗi bài thành một bài theo buổi gần nhất', async ({ app }) => {
  const P = basicPlan();
  await app.seed({ state: state() });
  const s1 = session(P.chest, addDays(TODAY, -7), [[P.bench, [[37.5, 10], [37.5, 10]]]]);
  const s2 = session(P.chest, addDays(TODAY, -2), [[P.bench, [[40, 8], [40, 8], [40, 7]]], [P.fly, [[30, 12]]]]);
  const s3 = session(P.back, addDays(TODAY, -1), [[P.lat, [[45, 10], [45, 9]]]]);
  const plan = await app.page.evaluate(s => window.__sota.planFromHistory(s), [s1, s2, s3]);
  expect(plan.map(d => d.name).sort()).toEqual([P.chest.name, P.back.name].sort());
  const chest = plan.find(d => d.name === P.chest.name);
  expect(chest.exercises.map(e => e.name)).toEqual([P.bench.name, P.fly.name]);
  expect(chest.exercises[0]).toMatchObject({ sets: 3, currentKg: 40, muscle: 'Ngực' });
  expect(chest.exercises[1]).toMatchObject({ sets: 1, currentKg: 30 });
});

test('BR-35.6 · hồ sơ HV chưa có GA mà có lịch sử → HLV bấm “Tạo giáo án từ lịch sử” → có ngày tập', async ({ app, hub }) => {
  const P = basicPlan();
  await hlvSeed(app, state({ days: [], sessions: [session(P.chest, addDays(TODAY, -2), [[P.bench, [[40, 8], [40, 8]]]]), session(P.back, addDays(TODAY, -1), [[P.lat, [[45, 10]]]])] }));
  await registerHlv(app, hub);
  await app.page.evaluate(() => window.__sota.switchProfile('p2'));
  await app.tab('plan');
  await app.click('plan-view', '[data-k="plan"]');
  await app.click('plan-from-history');
  await expect.poll(async () => (await app.idb('kv', 'state:p2')).days.map(d => d.name).sort()).toEqual([P.chest.name, P.back.name].sort());
});

test('BR-35.7 · HLV mở sửa bài trên hồ sơ HV → thấy lịch sử gần đây của bài', async ({ app, hub }) => {
  const P = basicPlan();
  await hlvSeed(app, state({ days: P.days, sessions: [session(P.chest, addDays(TODAY, -2), [[P.bench, [[40, 8], [40, 8]]]]), session(P.chest, addDays(TODAY, -9), [[P.bench, [[37.5, 10]]]])] }));
  await registerHlv(app, hub);
  await app.page.evaluate(() => window.__sota.switchProfile('p2'));
  await app.tab('plan');
  await app.act('toggle-day', `[data-id="${P.chest.id}"]`).click();
  await app.act('edit-ex', `[data-id="${P.bench.id}"]`).first().click();
  await expect(app.page.locator('.sheet')).toContainText('Lịch sử gần đây');
  await expect(app.page.locator('.sheet')).toContainText('40×8');
  await expect(app.page.locator('.sheet')).toContainText('37,5×10');
});

test('BR-35.8 · tập bài thay thế vẫn tính cùng ô: tổng quan HLV gộp một dòng; nhóm cơ và chất lượng buổi tính', async ({ app }) => {
  const P = basicPlan();
  const alt = ex('Đẩy ngực tạ đơn (DB press)', { muscle: 'Ngực', currentKg: 16, each: true });
  P.bench.alts = [alt];
  await app.seed({ state: state({ days: P.days }) });
  const s1 = session(P.chest, addDays(TODAY, -4), [[P.bench, [[40, 8], [40, 8], [40, 8]]]]);
  const s2 = session(P.chest, addDays(TODAY, -2), [[alt, [[16, 10], [16, 10], [16, 10]]]]);
  const r = await app.page.evaluate(({ s1, s2 }) => {
    const ov = window.__sota.dayOverview([s1, s2], en => { const so = window.__sota.slotOf(en.exId); return so ? { key: so.main.id, name: so.main.name } : { key: 'n:' + en.name, name: en.name }; });
    return { ov, q: window.__sota.sessQuality(s2) };
  }, { s1, s2 });
  expect(r.ov).toHaveLength(1);
  expect(r.ov[0].ex).toHaveLength(1);
  expect(r.ov[0].ex[0].name).toBe(P.bench.name);
  expect(r.ov[0].ex[0]).toMatchObject({ best: 40, lastKg: 16 });
  expect(r.q).toMatchObject({ plan: 3, done: 3, label: 'Tốt' });
});

test('giao-an.nhac-hlv.hv-bam-nut · HV chưa có giáo án bấm nhắc → khoá nút, HLV thấy "đang chờ giáo án" trong Phòng HLV', async ({ app, hub, device }) => {
  const { hv } = await pair(app, hub, device, { hlvDays: [] });
  await hv.tab('plan');
  await expect(hv.view()).toContainText('Chờ HLV gửi giáo án');
  await hv.click('ask-plan');
  await expect(hv.view()).toContainText('Đã nhắc HLV lúc');
  await expect(hv.act('ask-plan')).toBeDisabled();
  await app.tab('home');
  await expect.poll(async () => app.view().innerText(), { timeout: 45000 }).toContain('Lan đang chờ giáo án');
});

test('giao-an.nhac-hlv.may-chua-vai-khong-nut · máy chưa vai chỉ có Quét QR, không có nút nhắc HLV', async ({ app }) => {
  await app.goto();
  await expect(app.act('qr-scan')).toBeVisible();
  await expect(app.act('ask-plan')).toHaveCount(0);
});

test('giao-an.nhom-co.dong-bo.offline · nhóm cơ phụ HLV đặt đi theo giáo án sang máy HV; HV chỉ đọc', async ({ app, hub, device }) => {
  const P = basicPlan();
  P.bench.sec = ['Tay sau', 'Bụng'];
  const { hv } = await pair(app, hub, device, { hlvDays: P.days });
  await expect.poll(async () => (await hv.state()).days.flatMap(d => d.exercises).find(e => e.name === P.bench.name)?.sec, { timeout: 30000 }).toEqual(['Tay sau', 'Bụng']);
  await hv.tab('plan');
  await hv.view().locator('[data-act="toggle-day"]').first().click();
  await expect(hv.view()).toContainText('Phụ: Tay sau, Bụng');
  await expect(hv.act('sec-toggle')).toHaveCount(0);
});

test('giao-an.goi-y.hv-khong-thay · máy HV có ngày 2 bài: không có gợi ý giáo án', async ({ app }) => {
  const P = basicPlan();
  await app.seed({ state: state({ days: [day('Ngắn', [P.bench, P.lat])], settings: { sync: { s: 'https://gadn-push.test', dk: 'dk-test', i: 'lan', ten: 'Lan' } } }) });
  await app.tab('plan');
  await app.view().locator('[data-act="toggle-day"]').first().click();
  await expect(app.view()).not.toContainText('buổi hơi ít');
});

test('hlv.nhac-luat · giáo án sai luật: giữ bản gửi, báo một lần; Vẫn gửi thì học viên nhận', async ({ app, hub, device }) => {
  const P = basicPlan();
  const short = day('Ngắn', [P.bench, P.lat]);
  const { hv } = await pair(app, hub, device, { hlvDays: [short] });
  await app.tab('home');
  await expect.poll(async () => app.view().innerText(), { timeout: 45000 }).toMatch(/Giáo án của Lan (chưa gửi · có điều cần xem|có 1 điều cần xem)/);
  const held = /chưa gửi/.test(await app.view().innerText());
  if (held) {
    expect((await hv.state()).days).toHaveLength(0);
    await app.view().locator('[data-act="rule-ask"]').first().click();
    await expect(app.sheet()).toContainText('gợi ý của app, không phải khuyến nghị chính thức');
    await app.click('rule-send');
  }
  await expect.poll(async () => (await hv.state()).days.length, { timeout: 45000 }).toBe(1);
});

test('phuong-phap-tap.dong-bo.hlv-chi-doc · HV thêm máy → HLV thấy; HLV đổi giáo án thì lựa chọn máy của HV còn nguyên', async ({ app, hub, device }) => {
  test.setTimeout(120000);
  const P = basicPlan();
  P.bench.method = 'may'; P.bench.mname = 'Máy đẩy ngực';
  const { hv } = await pair(app, hub, device, { hlvDays: P.days });
  await expect.poll(async () => (await hv.state()).days.length, { timeout: 30000 }).toBe(2);
  const bench = (await hv.state()).days.flatMap(d => d.exercises).find(e => e.name === P.bench.name);
  expect(bench.method).toBe('may');
  await hv.tab('plan');
  await hv.view().locator('[data-act="toggle-day"]').first().click();
  await hv.view().locator(`[data-act="edit-ex"][data-id="${bench.id}"]`).click();
  await hv.click('machine-new');
  await hv.page.fill('#m-name', 'Máy phòng A');
  await hv.page.fill('#m-rungs', '10 20 30');
  await hv.click('m-save');
  await expect.poll(async () => ((await app.idb('kv', 'state:p2')) || {}).machines?.length, { timeout: 45000 }).toBe(1);
  expect((await app.idb('kv', 'state:p2')).machines[0].name).toBe('Máy phòng A');
  const pick = (await hv.state()).machinePick[bench.id];
  expect(pick).toBeTruthy();
  await hv.page.keyboard.press('Escape');   /* đóng bảng đang mở: máy HV tạm dừng kéo giáo án khi đang sửa */
  /* HLV đổi giáo án: thêm một ngày */
  await app.page.evaluate(() => window.__sota.switchProfile('p2'));
  await app.tab('plan');
  await app.click('add-day');
  await app.page.fill('#f-dayname', 'Chân');
  await app.click('save-day');
  await expect.poll(async () => (await hv.state()).days.length, { timeout: 45000 }).toBe(3);
  expect((await hv.state()).machinePick[bench.id]).toBe(pick);
});
