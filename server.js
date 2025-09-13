const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const server = http.createServer((req, res) => {
  console.log(`Incoming request: ${req.url}`);

  // helper to serve files
  const serveFile = (filePath, contentType, statusCode = 200) => {
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("500 - Internal Server Error");
      } else {
        res.writeHead(statusCode, { "Content-Type": contentType });
        res.end(data);
      }
    });
  };

  // Routes
  if (req.url === "/") {
    serveFile(path.join(__dirname, "index.html"), "text/html");
  } else if (req.url === "/about") {
    serveFile(path.join(__dirname, "about.html"), "text/html");
  } else if (req.url === "/contact") {
    serveFile(path.join(__dirname, "contact.html"), "text/html");
  } else if (req.url === "/style.css") {
    serveFile(path.join(__dirname, "style.css"), "text/css");
  } else {
    serveFile(path.join(__dirname, "404.html"), "text/html", 404);
  }
});

server.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
