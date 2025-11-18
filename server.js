const http = require("http");

const server = http.createServer((request, response) => {
  const url = request.url;
  if (url === "/") {
    response.writeHead(200, { "Content-type": "text/html" });
    response.end(`<h1>hello from Node.js welcom page</h1>
      <p>current url is ${url}</p>
      <a href="/about">visit about page</a>`);
  } else if (url === "/about") {
    response.writeHead(200, { "Content-type": "text/html" });
    response.end(
      `<h1>hello this is about page</h1><p>current url is ${url}</p><a href="/">go home</a>`
    );
  } else {
    response.writeHead(404, { "Content-type": "text/html" });
    response.end(`<h1>page Not found</h1>`);
  }
  // response.statusCode = 200;
  // response.setHeader("Content-Type", "text/html");

  // response.end("<h1>Hello from Node.js</h1>");
});

server.listen(3000, "localhost", () => {
  console.log("Server is running on http://localhost:3000");
});
