import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8000;

let tecnicos = [
    { id: 1, nome: "roger machado", time: "sao paulo", desde: "2026" },
    { id: 2, nome: "leonardo jardim", time: "flamengo", desde: "2026" },
    { id: 3, nome: "artur jorge", time: "cruzeiro", desde: "2026" },
    { id: 4, nome: "luis zubeldia", time: "fluminense", desde: "2025" },
    { id: 5, nome: "paulo pezzolano", time: "internacional", desde: "2025" },
    { id: 6, nome: "luis castro", time: "gremio", desde: "2025" },
    { id: 7, nome: "eduardo dominguez", time: "atletico mg", desde: "2026" },
    { id: 8, nome: "franclim carvalho", time: "botafogo", desde: "2026" },
    { id: 9, nome: "renato gaucho", time: "vasco", desde: "2026" },
    { id: 10, nome: "jair ventura", time: "vitoria", desde: "2025" },
    { id: 11, nome: "fernando diniz", time: "corinthians", desde: "2026" },
    { id: 12, nome: "cuca", time: "santos", desde: "2026" },
    { id: 13, nome: "thiago carpini", time: "fortaleza", desde: "2026" },
    { id: 14, nome: "rafael guanaes", time: "mirassol", desde: "2025" },
    { id: 15, nome: "vagner mancini", time: "bragantino", desde: "2025" },
    { id: 16, nome: "leo conde", time: "remo", desde: "2026" },
    { id: 17, nome: "abel ferreira", time: "palmeiras", desde: "2020" },
    { id: 18, nome: "odair hellmann", time: "athletico pr", desde: "2025" },
    { id: 19, nome: "rogerio ceni", time: "bahia", desde: "2023" },
    { id: 20, nome: "fabio matias", time: "chapecoense", desde: "2026" },
    { id: 21, nome: "fernando seabra", time: "coritiba", desde: "2025" },
    { id: 22, nome: "enderson moreira", time: "gremio novorizontino", desde: "2025" },
    { id: 23, nome: "allan aal", time: "londrina", desde: "2026" },
    { id: 24, nome: "ricardo catala", time: "sao bernardo", desde: "2023" },
    { id: 25, nome: "eduardo barros", time: "cuiaba", desde: "2025" },
    { id: 26, nome: "eduardo souza", time: "atletico goianiense", desde: "2026" },
    { id: 27, nome: "eduardo barroca", time: "crb", desde: "2025" },
    { id: 28, nome: "mauricio barbieri", time: "juventude", desde: "2025" },
    { id: 29, nome: "rodrigo santana", time: "ponte preta", desde: "2025" },
    { id: 30, nome: "roger silva", time: "america mineiro", desde: "2026" },
    { id: 31, nome: "guto ferreira", time: "vila nova", desde: "2026" },
    { id: 32, nome: "mozart", time: "ceara", desde: "2025" },
    { id: 33, nome: "cauan de almeida", time: "avai", desde: "2025" },
    { id: 34, nome: "luizinho lopes", time: "operario fec", desde: "2026" },
    { id: 35, nome: "alex", time: "athletic club", desde: "2026" },
    { id: 36, nome: "daniel paulista", time: "goias", desde: "2025" },
    { id: 37, nome: "eduardo baptista", time: "criciuma", desde: "2025" },
    { id: 38, nome: "marcio goiano", time: "sport recife", desde: "2026" },
    { id: 39, nome: "helio dos anjos", time: "nautico", desde: "2025" },
    { id: 40, nome: "claudio tencati", time: "botafogo fc", desde: "2025" }
];

app.get("/", (request, response) => {
    response.json(tecnicos);
});

app.get("/tecnicos/nome/:nome", (request, response) => {
    const nome = request.params.nome.toLowerCase();

    const resultado = tecnicos.filter(
        t => t.nome.toLowerCase() === nome
    );

    if (resultado.length === 0) {
        return response.status(404).json({
            mensagem: "nao encontrado"
        });
    }

    response.json(resultado);
});

app.get("/tecnicos/time/:time", (request, response) => {
    const time = request.params.time.toLowerCase();

    const resultado = tecnicos.filter(
        t => t.time.toLowerCase() === time
    );

    if (resultado.length === 0) {
        return response.status(404).json({
            mensagem: "nao encontrado"
        });
    }

    response.json(resultado);
});

app.get("/tecnicos/desde/:desde", (request, response) => {
    const desde = request.params.desde;

    const resultado = tecnicos.filter(
        t => t.desde === desde
    );

    if (resultado.length === 0) {
        return response.status(404).json({
            mensagem: "nao encontrado"
        });
    }

    response.json(resultado);
});

app.get("/tecnicos/:id", (request, response) => {
    const id = parseInt(request.params.id);

    const tecnico = tecnicos.find(
        t => t.id === id
    );

    if (!tecnico) {
        return response.status(404).json({
            mensagem: "nao encontrado"
        });
    }

    response.json(tecnico);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://127.0.0.1:${PORT}`);
});