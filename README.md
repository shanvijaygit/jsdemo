# JavaScript demo

A small browser and Node.js example that fetches a list of todos from
[JSONPlaceholder](https://jsonplaceholder.typicode.com/) and prints the first
five. It demonstrates ES modules, functions, arrays, objects, `async`/`await`,
and `fetch`.

## Run in a browser

Visit the [live demo](https://shanvijaygit.github.io/jsdemo/) when GitHub Pages
is enabled for this repository. To run it locally, serve the repository directory
over HTTP (for example, `python3 -m http.server 8000`) and open
`http://localhost:8000/`. Opening the HTML file directly may block modules.

## Run in Node.js

Install Node.js 18 or newer, then:

```sh
git clone https://github.com/shanvijaygit/jsdemo.git
cd jsdemo
npm start
```

No packages need to be installed. The demo requires an internet connection to
reach JSONPlaceholder. Request failures are reported in the terminal.

Run the offline tests with `npm test`.
