import assert from 'node:assert/strict';
import test from 'node:test';
import { fetchTodos, formatTodos } from './todos.js';

test('fetches todos and formats at most five', async () => {
  const items = Array.from({ length: 6 }, (_, index) => ({
    id: index + 1,
    title: `Task ${index + 1}`,
    completed: index === 0,
  }));
  const todos = await fetchTodos(async (url) => {
    assert.equal(url, 'https://jsonplaceholder.typicode.com/todos');
    return { ok: true, json: async () => items };
  });

  assert.deepEqual(formatTodos(todos), [
    '1. [done] Task 1',
    '2. [todo] Task 2',
    '3. [todo] Task 3',
    '4. [todo] Task 4',
    '5. [todo] Task 5',
  ]);
});

test('reports unsuccessful responses', async () => {
  await assert.rejects(
    fetchTodos(async () => ({ ok: false, status: 503 })),
    /status 503/,
  );
});
