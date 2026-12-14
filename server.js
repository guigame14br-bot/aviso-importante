const http = require("http");
const { WebSocketServer } = require("ws");

const servidor = http.createServer((req, res) => {
    if (req.url === "/fatura") {
        console.log("Nova visualização registrada!");

        wss.clients.forEach((cliente) => {
            if (cliente.readyState === 1) {
                cliente.send(JSON.stringify({
                    tipo: "visualizacao"
                }));
            }
        });

        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <!DOCTYPE html>
            <html lang="pt-BR">
            <head>
                <meta charset="UTF-8">
                <title>Aviso importante</title>
            </head>
            <body>
                <h1>Aviso importante</h1>
                <p>Esta página registra contagens anônimas de visualizações.</p>
            </body>
            </html>
        `);
        return;
    }

    res.writeHead(200, {
        "Content-Type": "text/plain; charset=utf-8"
    });

    res.end("Servidor funcionando!");
});

const wss = new WebSocketServer({ server: servidor });

servidor.listen(process.env.PORT || 3000, "0.0.0.0", () => {
    console.log("Servidor iniciado!");
});
