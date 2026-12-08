import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import worker from '../site-worker/index.ts';

const url = 'https://threadkeeper.example.invalid/api/waitlist';
const signup = (fields: Record<string, string>, headers?: HeadersInit) =>
  new Request(url, { method: 'POST', headers, body: new URLSearchParams(fields) });

function database() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../site-worker/migrations/0001_waitlist.sql', import.meta.url), 'utf8'));
  const env = {
    WAITLIST: {
      prepare: (sql: string) => ({
        bind: (email: string, name: string | null, role: string | null) => ({
          run: async () => {
            db.prepare(sql).run(email, name, role);
            return { success: true };
          },
        }),
      }),
    },
  };
  return { db, env };
}

test('waitlist stores normalized addresses once and does not overwrite signup details', async () => {
  const { db, env } = database();
  try {
    const address = 'test+waitlist@example.invalid';
    const first = await worker.fetch(signup({ email: ` ${address.toUpperCase()} `, name: ' Example ', role: 'developer' }), env);
    const duplicate = await worker.fetch(signup({ email: address, name: 'Different', role: 'team' }), env);
    assert.equal(first.status, 200);
    assert.equal(duplicate.status, 200);
    assert.deepEqual(await duplicate.json(), await first.json());
    const rows = db.prepare('SELECT email, name, role FROM waitlist').all();
    assert.deepEqual(rows.map((row) => ({ ...row })), [{ email: address, name: 'Example', role: 'developer' }]);
  } finally {
    db.close();
  }
});

test('waitlist rejects invalid requests and silently drops honeypot submissions', async () => {
  const { db, env } = database();
  try {
    const email = 'test@example.invalid';
    const get = await worker.fetch(new Request(url), env);
    assert.equal(get.status, 405);
    assert.equal(get.headers.get('Allow'), 'POST');
    assert.equal((await worker.fetch(new Request(url + '/other'), env)).status, 404);
    assert.equal((await worker.fetch(signup({ email: 'not-an-email' }), env)).status, 400);
    assert.equal((await worker.fetch(signup({ email, role: 'other' }), env)).status, 400);
    assert.equal((await worker.fetch(signup({ email, name: 'a'.repeat(101) }), env)).status, 400);
    assert.equal((await worker.fetch(signup({ email, name: 'a'.repeat(4096) }), env)).status, 413);
    assert.equal((await worker.fetch(signup({ email }, { Origin: 'https://other.example.invalid' }), env)).status, 403);
    const honeypot = await worker.fetch(signup({ email, website: 'spam.example.invalid' }), env);
    assert.equal(honeypot.status, 200);
    assert.equal(db.prepare('SELECT COUNT(*) AS count FROM waitlist').get()?.count, 0);
  } finally {
    db.close();
  }
});

test('waitlist supports native form navigation and keeps failed storage details private', async () => {
  const { db, env } = database();
  try {
    const body = { email: 'test@example.invalid' };
    const response = await worker.fetch(signup(body, { Accept: 'text/html' }), env);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Content-Type'), 'text/html; charset=utf-8');
    assert.match(await response.text(), /Back to Threadkeeper/);
    db.close();

    const failed = await worker.fetch(signup(body), env);
    assert.equal(failed.status, 503);
    assert.deepEqual(await failed.json(), { message: 'Could not submit right now. Please try again.' });
  } finally {
    if (db.isOpen) db.close();
  }
});
