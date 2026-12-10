import { fetchTodos, formatTodos } from './todos.js';

const status = document.querySelector('#status');
const list = document.querySelector('#todos');

try {
  const todos = await fetchTodos();
  for (const todo of formatTodos(todos)) {
    const item = document.createElement('li');
    item.textContent = todo;
    list.append(item);
  }
  status.textContent = todos.length === 0 ? 'No todos found.' : '';
} catch (error) {
  status.textContent = `Unable to load todos: ${error.message}`;
}
