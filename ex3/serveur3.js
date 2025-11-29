const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  fs.readFile("message.txt", "utf8", (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/html" });
      res.end("<h1>Erreur serveur</h1><p>Impossible de lire le fichier.</p>");
      return;
    }
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
            <html>
                <head>
                    <title>Mon Serveur Node</title>
                </head>
                <body>
                    <h1>Bienvenue !</h1>
                    <p>${data}</p>
                    <footer>— Votre serveur Node.js</footer>
                </body>
            </html>
        `);
  });
});

server.listen(8081, () => {
  console.log("Serveur démarré sur http://localhost:8081");
});
