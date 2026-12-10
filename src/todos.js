const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos';

export async function fetchTodos(fetchImpl = fetch) {
  const response = await fetchImpl(TODOS_URL);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

export function formatTodos(todos) {
  return todos.slice(0, 5).map(({ id, title, completed }) => {
    const status = completed ? 'done' : 'todo';
    return `${id}. [${status}] ${title}`;
  });
}
