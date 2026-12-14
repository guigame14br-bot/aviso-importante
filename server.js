const http = require("http");
const notifier = require("node-notifier");

const servidor = http.createServer((req, res) => {

    if (req.url === "/fatura") {

        console.log("Alguém acessou seu link!");

        notifier.notify({
            title: "Novo acesso!",
            message: "Alguém acessou seu link."
        });

        res.writeHead(200, {
            "Content-Type": "text/plain; charset=utf-8"
        });

        res.end("Acesso registrado com sucesso!");
        return;
    }

    res.writeHead(200, {
        "Content-Type": "text/plain; charset=utf-8"
    });

    res.end("Servidor funcionando!");
});

servidor.listen(3000, () => {
    console.log("Servidor iniciado!");
    console.log("http://localhost:3000");
});