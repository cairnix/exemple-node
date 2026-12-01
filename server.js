// App d'exemple de cairnix : répond sur $PORT (3000 par défaut), sans aucune configuration.
const http = require("node:http");
const port = Number(process.env.PORT || 3000);
http
  .createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
    res.end("Bonjour depuis cairnix (Node.js)\n");
  })
  .listen(port, () => console.log(`à l'écoute sur le port ${port}`));
