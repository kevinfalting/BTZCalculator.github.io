const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const source = name => fs.readFileSync(path.join(__dirname, '../js', name), 'utf8');
const key = 'btz.dates';

function openPage(storage = new Map(), { failRead = false, failWrite = false } = {}) {
  const fields = Object.fromEntries(
    ['enlistmentDate', 'a1cDate', 'error', 'btzBoardDate', 'sraBTZSewOnDate', 'sraSewOnDate'].map(id => [
      id, { value: '', innerHTML: '', addEventListener(event, fn) { this[event] = fn; } }
    ])
  );
  const context = vm.createContext({
    document: {
      getElementById: id => fields[id],
      addEventListener(event, fn) { if (event === 'DOMContentLoaded') fn(); }
    },
    localStorage: {
      getItem(name) { if (failRead) throw Error('blocked'); return storage.get(name) ?? null; },
      setItem(name, value) { if (failWrite) throw Error('blocked'); storage.set(name, value); }
    },
    setupThemeToggle() {}
  });
  vm.runInContext(source('btz.js'), context);
  vm.runInContext(source('calculator.js'), context);
  return { fields, defaultDate: vm.runInContext('toISODate(addMonths(new Date(), -12))', context) };
}

test('first visit calculates with one-year-ago defaults without saving them', () => {
  const storage = new Map();
  const { fields, defaultDate } = openPage(storage);
  assert.equal(fields.enlistmentDate.value, defaultDate);
  assert.equal(fields.a1cDate.value, defaultDate);
  assert.ok(fields.btzBoardDate.innerHTML);
  assert.equal(storage.has(key), false);
});

test('both edits are saved and restored on a return visit with the same projections', () => {
  const storage = new Map();
  const { fields } = openPage(storage);
  fields.enlistmentDate.value = '2023-01-15';
  fields.enlistmentDate.change();
  fields.a1cDate.value = '2023-06-15';
  fields.a1cDate.change();
  assert.deepEqual(JSON.parse(storage.get(key)), { enlistmentDate: '2023-01-15', a1cDate: '2023-06-15' });
  const reopened = openPage(storage).fields;
  assert.equal(reopened.enlistmentDate.value, '2023-01-15');
  assert.equal(reopened.a1cDate.value, '2023-06-15');
  assert.equal(reopened.btzBoardDate.innerHTML, fields.btzBoardDate.innerHTML);
  assert.equal(reopened.sraSewOnDate.innerHTML, fields.sraSewOnDate.innerHTML);
});

test('cleared input remains cleared and validation is shown after reopening', () => {
  const storage = new Map();
  const { fields } = openPage(storage);
  fields.a1cDate.value = '';
  fields.a1cDate.change();
  const reopened = openPage(storage).fields;
  assert.equal(reopened.a1cDate.value, '');
  assert.ok(reopened.error.innerHTML);
  assert.equal(reopened.btzBoardDate.innerHTML, '');
});

test('corrupt JSON uses defaults; valid individual saved dates survive malformed siblings', () => {
  const storage = new Map([[key, '{bad json']]);
  const { fields, defaultDate } = openPage(storage);
  assert.equal(fields.enlistmentDate.value, defaultDate);
  assert.equal(fields.a1cDate.value, defaultDate);
  storage.set(key, JSON.stringify({ enlistmentDate: '2023-01-15', a1cDate: '2023-02-31' }));
  const reopened = openPage(storage);
  assert.equal(reopened.fields.enlistmentDate.value, '2023-01-15');
  assert.equal(reopened.fields.a1cDate.value, reopened.defaultDate);
});

test('blocked storage reads and writes do not break calculation', () => {
  const { fields, defaultDate } = openPage(new Map(), { failRead: true, failWrite: true });
  assert.equal(fields.enlistmentDate.value, defaultDate);
  fields.enlistmentDate.value = '2023-01-15';
  fields.enlistmentDate.change();
  fields.a1cDate.value = '2023-06-15';
  fields.a1cDate.change();
  assert.ok(fields.btzBoardDate.innerHTML);
  assert.equal(fields.error.innerHTML, '');
});
