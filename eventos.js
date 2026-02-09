// ==========================
// CSV dos eventos
// ==========================
const csv = `
id,nome,data,estilo,horario
1,Reunião de pais,07 de fevereiro,Educacional,Variavel
2,Entrega de uniformes,30 de janeiro,Educacional,Variavel
3,Copinha - 1 rodada,05 de janeiro,Familia,Noite
4,Folia de reis,06 de janeiro,Familia,Noite
5,Copinha - 2 rodada,08 de janeiro,Familia,Tarde
6,Inscrições drama da paixão,11 de janeiro,Educacional,Manhã
7,Copinha - 3 rodada,11 de janeiro,Familia,Manhã
8,Copinha - 2 fase,13 de janeiro,Familia,Tarde
9,Oficina de preservação digital,15 de janeiro,Educacional,Tarde
10,Copinha - 3 fase,15 de janeiro,Familia,Tarde
`;

// ==========================
// Converter CSV para objetos
// ==========================
function csvParaArray(csv) {
    const linhas = csv.trim().split("\n");
    const cabecalho = linhas.shift().split(",");

    return linhas.map(linha => {
        const valores = linha.split(",");
        let obj = {};
        cabecalho.forEach((coluna, index) => {
            obj[coluna] = valores[index];
        });
        return obj;
    });
}

const eventos = csvParaArray(csv);

// ==========================
// Mostrar eventos na tela
// ==========================
function mostrarEventos(lista) {
    const div = document.getElementById("lista");
    div.innerHTML = "";

    lista.forEach(evento => {
        div.innerHTML += `
            <div class="evento">
                <h3>${evento.nome}</h3>
                <p><strong>Data:</strong> ${evento.data}</p>
                <p><strong>Estilo:</strong> ${evento.estilo}</p>
                <p><strong>Horário:</strong> ${evento.horario}</p>
                <hr>
            </div>
        `;
    });
}

// Mostrar todos quando abrir o site
mostrarEventos(eventos);

// ==========================
// Função de busca
// ==========================
function buscar() {
    const nome = document.getElementById("name").value.toLowerCase();
    const estilo = document.getElementById("estilo").value;
    const hora = document.getElementById("Hora").value;

    const filtrados = eventos.filter(e =>
        e.nome.toLowerCase().includes(nome) &&
        (estilo === "" || e.estilo === estilo) &&
        (hora === "" || e.horario === hora)
    );

    mostrarEventos(filtrados);
}
