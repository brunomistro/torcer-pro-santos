// Mensagem para cada combinação possível (chave = nomes em ordem fixa)
const MENSAGENS = {
  "": "Escolha até duas. Só duas.",
  torcer: "Coração alvinegro. Por enquanto, tudo bem.",
  assistir: "Assistindo sem torcer? Curioso.",
  feliz: "Feliz. Aproveite enquanto dura.",
  "torcer,assistir": "Santista raiz. A felicidade fica para depois.",
  "torcer,feliz": "Torce, mas não assiste. Sábia decisão.",
  "assistir,feliz": "Assiste e é feliz? Então não torce pro Santos.",
};

const caixas = [...document.querySelectorAll(".opcao input")];
const mensagem = document.querySelector(".mensagem");

// Em ordem de seleção: a primeira é a mais antiga
let selecionadas = [];

function atualizarMensagem() {
  const chave = caixas
    .filter((c) => c.checked)
    .map((c) => c.name)
    .join(",");
  mensagem.textContent = MENSAGENS[chave];
  // Reinicia a animação de entrada
  mensagem.classList.remove("surge");
  void mensagem.offsetWidth;
  mensagem.classList.add("surge");
}

function sacudir(caixa) {
  const label = caixa.closest(".opcao");
  label.classList.remove("sacode");
  void label.offsetWidth;
  label.classList.add("sacode");
}

for (const caixa of caixas) {
  caixa.addEventListener("change", () => {
    if (!caixa.checked) {
      selecionadas = selecionadas.filter((c) => c !== caixa);
    } else {
      selecionadas.push(caixa);
      if (selecionadas.length > 2) {
        // A terceira escolha derruba a mais antiga
        const antiga = selecionadas.shift();
        antiga.checked = false;
        sacudir(antiga);
      }
    }
    atualizarMensagem();
  });
}

atualizarMensagem();
