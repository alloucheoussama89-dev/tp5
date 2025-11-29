const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Bonjour");
});

server.listen(8081, () => {
  console.log("Serveur démarré sur http://localhost:8081");
});
