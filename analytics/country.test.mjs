import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import collector from './collector/_worker.js';

const schema = readFileSync(new URL('schema.sql', import.meta.url), 'utf8');

test('country report preserves old totals, rejects spoofing and never serves counts', async () => {
  const db = new DatabaseSync(':memory:');
  db.exec(schema.split('CREATE TABLE IF NOT EXISTS country_totals')[0]);
  db.exec("UPDATE totals SET total = 7 WHERE metric = 'murr_view'");
  db.exec(schema);
  const report = () => db.prepare('SELECT * FROM country_report ORDER BY country').all()
    .map(row => ({ ...row }));
  const STATS = {
    prepare: sql => ({ bind: (...args) => () => db.prepare(sql).run(...args) }),
    batch(statements) {
      db.exec('BEGIN');
      try {
        statements.forEach(run => run());
        db.exec('COMMIT');
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
  };
  const send = (country, metric = 'murr_view', method = 'POST', origin = 'https://uanvi.github.io') =>
    collector.fetch({
      url: 'https://example.org/event/' + metric + '?country=FR',
      headers: new Headers({ Origin: origin, 'CF-IPCountry': 'FR' }),
      method, cf: country === undefined ? undefined : { country },
    }, { STATS });

  assert.equal((await send('UA', 'country_report', 'GET')).status, 404);
  assert.equal((await send('UA', 'murr_view', 'GET')).status, 405);
  assert.equal((await send('UA', 'murr_view', 'POST', 'https://example.org')).status, 403);
  assert.deepEqual(report(), [{ country: 'legacy', murr_view: 7, me_photo: 0 }]);
  for (const [country, metric] of [['UA'], ['UA'], ['UA', 'me_photo'], ['US', 'me_photo'],
    [undefined], ['T1'], [null, 'me_photo']]) {
    const response = await send(country, metric);
    assert.equal(response.status, 204);
    assert.equal(await response.text(), '');
  }
  db.exec(schema);
  assert.deepEqual(report(), [
    { country: 'UA', murr_view: 2, me_photo: 1 },
    { country: 'US', murr_view: 0, me_photo: 1 },
    { country: 'XX', murr_view: 2, me_photo: 1 },
    { country: 'legacy', murr_view: 7, me_photo: 0 },
  ]);
  assert.deepEqual(db.prepare('SELECT total FROM totals ORDER BY metric').all().map(row => row.total), [3, 11]);
  db.close();
});
