function trocarTema() {
  document.body.classList.toggle("escuro");
  document.body.classList.toggle("claro");

  if (document.body.classList.contains("escuro")) {
    document.querySelector("h1").innerText = "Modo Escuro";
  } else {
    document.querySelector("h1").innerText = "Modo Claro";
  }
}