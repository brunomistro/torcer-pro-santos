const caixas = [...document.querySelectorAll(".opcao input")];

// Em ordem de seleção: a primeira é a mais antiga
let selecionadas = [];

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
  });
}
