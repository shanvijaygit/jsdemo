import { fetchTodos, formatTodos } from './todos.js';

async function main() {
  const todos = await fetchTodos();
  console.log(formatTodos(todos).join('\n'));
}

main().catch((error) => {
  console.error('Unable to load todos:', error.message);
  process.exitCode = 1;
});
