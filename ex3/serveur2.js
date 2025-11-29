const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  fs.readFile("message.txt", "utf8", (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Erreur serveur : impossible de lire le fichier.");
      return;
    }
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(data);
  });
});

server.listen(8081, () => {
  console.log("Serveur démarré sur http://localhost:8081");
});
