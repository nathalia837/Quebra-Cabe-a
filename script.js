const pecas = document.querySelectorAll(".peca");
const espacos = document.querySelectorAll(".espaco");
const mensagem = document.getElementById("mensagem");
const botaoReiniciar = document.getElementById("reiniciar");

let pecasCorretas = 0;

// Quando começa a arrastar
pecas.forEach(peca => {

    peca.addEventListener("dragstart", (event) => {

        event.dataTransfer.setData(
            "text/plain",
            event.target.id
        );

    });

});

// Quando a peça passa por cima de um espaço
espacos.forEach(espaco => {

    espaco.addEventListener("dragover", (event) => {

        event.preventDefault();

        espaco.classList.add("destacado");

    });

    // Quando sai do espaço
    espaco.addEventListener("dragleave", () => {

        espaco.classList.remove("destacado");

    });

    // Quando solta a peça
    espaco.addEventListener("drop", (event) => {

        event.preventDefault();

        espaco.classList.remove("destacado");

        const idPeca = event.dataTransfer.getData("text/plain");

        const peca = document.getElementById(idPeca);

        // Verifica se é o lugar correto
        if (espaco.dataset.peca === idPeca) {

            espaco.appendChild(peca);

            peca.style.width = "100%";
            peca.style.height = "100%";

            espaco.classList.add("correto");

            pecasCorretas++;

            mensagem.textContent =
                "✅ Boa! Você colocou uma peça corretamente!";

            // Verifica se terminou
            if (pecasCorretas === pecas.length) {

                mensagem.textContent =
                    "🎉 Parabéns! Você completou o quebra-cabeça!";

            }

        } else {

            mensagem.textContent =
                "❌ Lugar errado! Tente novamente.";

        }

    });

});

// Botão reiniciar
botaoReiniciar.addEventListener("click", () => {

    const areaPecas = document.getElementById("pecas");

    pecas.forEach(peca => {

        areaPecas.appendChild(peca);

        peca.style.width = "100px";
        peca.style.height = "100px";

    });

    espacos.forEach(espaco => {

        espaco.classList.remove("correto");
        espaco.classList.remove("destacado");

    });

    pecasCorretas = 0;

    mensagem.textContent = "";

});