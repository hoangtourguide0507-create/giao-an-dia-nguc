// Phương pháp tập, máy tập của học viên và bảng khối lượng (phuong-phap-tap).
import { test, expect } from '../helpers/fixtures.mjs';
import { state, basicPlan } from '../helpers/data.mjs';

const hvSync = { s: 'https://gadn-push.test', dk: 'dk-test', i: 'lan', ten: 'Lan' };
const planMay = () => { const P = basicPlan(); P.bench.method = 'may'; P.bench.mname = 'Máy đẩy ngực'; return P; };
async function openBench(app, P) {
  await app.tab('plan');
  await app.view().locator(`[data-act="toggle-day"][data-id="${P.chest.id}"]`).click();
  await app.view().locator(`[data-act="edit-ex"][data-id="${P.bench.id}"]`).click();
}

test('phuong-phap-tap.may.chon-nho · HV thêm máy với bảng cố định, chọn cho bài và máy nhớ lựa chọn', async ({ app }) => {
  const P = planMay();
  await app.seed({ state: state({ days: P.days, settings: { sync: hvSync } }) });
  await openBench(app, P);
  await expect(app.sheet()).toContainText('Máy tập của bạn');
  await app.click('machine-new');
  await app.page.fill('#m-name', 'Máy đẩy ngực phòng A');
  await app.page.fill('#m-rungs', '10 20 30 40');
  await app.click('m-save');
  const st = await app.state();
  expect(st.machines).toHaveLength(1);
  expect(st.machines[0]).toMatchObject({ name: 'Máy đẩy ngực phòng A', kind: 'may', mode: 'bang', rungs: [10, 20, 30, 40] });
  expect(st.machinePick[P.bench.id]).toBe(st.machines[0].id);
  await app.page.keyboard.press('Escape');
  await app.flushed();
  await app.reload();
  await openBench(app, P);
  await expect(app.sheet().locator('#f-machine')).toHaveValue(st.machines[0].id);
});

test('phuong-phap-tap.bang.khong-hop-le · bảng có mức trùng bị từ chối', async ({ app }) => {
  const P = planMay();
  await app.seed({ state: state({ days: P.days, settings: { sync: hvSync } }) });
  await openBench(app, P);
  await app.click('machine-new');
  await app.page.fill('#m-name', 'Máy lỗi');
  await app.page.fill('#m-rungs', '10 10 20');
  await app.click('m-save');
  await expect(app.toast()).toContainText('Bảng khối lượng không hợp lệ');
  expect((await app.state()).machines || []).toHaveLength(0);
});

test('phuong-phap-tap.may.xoa-may-dang-chon · xoá máy đang chọn thì bài về chưa chọn máy', async ({ app }) => {
  const P = planMay();
  const m = { id: 'mA', name: 'Máy A', kind: 'may', mode: 'bang', rungs: [10, 20, 30], u: 1 };
  await app.seed({ state: state({ days: P.days, machines: [m], machinePick: { [P.bench.id]: 'mA' }, settings: { sync: hvSync } }) });
  await openBench(app, P);
  await app.click('machine-edit', '[data-m="mA"]');
  await app.click('m-del');
  const st = await app.state();
  expect(st.machines).toHaveLength(0);
  expect(st.machinePick[P.bench.id]).toBeUndefined();
});

test('phuong-phap-tap.goi-y.khoi-dong-theo-bang · máy bảng cố định: set khởi động chỉ là mức trong bảng', async ({ app }) => {
  const P = planMay();
  const m = { id: 'mA', name: 'Máy A', kind: 'may', mode: 'bang', rungs: [10, 20, 30, 40, 50, 60], u: 1 };
  await app.seed({ state: state({ days: P.days, machines: [m], machinePick: { [P.bench.id]: 'mA' }, settings: { sync: hvSync } }) });
  await app.view().locator(`[data-act="pick-day"][data-id="${P.chest.id}"]`).click();
  await app.view().locator('.hero [data-act="start-day"]').click();
  const kgs = await app.page.locator('[data-act="warm"]').evaluateAll(bs => bs.slice(0, 3).map(b => parseFloat(b.textContent.replace(',', '.'))));
  expect(kgs.length).toBeGreaterThan(0);
  expect(kgs.every(k => [10, 20, 30, 40, 50, 60].includes(k))).toBe(true);
});

test('phuong-phap-tap.dong-bo.may-chua-vai · máy chưa vai lưu máy tập trên máy, không có kênh đồng bộ', async ({ app }) => {
  const P = planMay();
  await app.seed({ state: state({ days: P.days }) });
  await openBench(app, P);
  await app.click('machine-new');
  await app.page.fill('#m-name', 'Máy cục bộ');
  await app.page.selectOption('#m-mode', 'tu-do');
  await app.click('m-save');
  const st = await app.state();
  expect(st.machines[0]).toMatchObject({ name: 'Máy cục bộ', mode: 'tu-do' });
  expect(st.settings.sync).toBeUndefined();
});
