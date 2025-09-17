document.addEventListener("DOMContentLoaded", () => {
    const boasVindas = document.getElementById("boas-vindas");
    const funcionario = localStorage.getItem("funcionarioLogado") || "Funcionário";

    boasVindas.textContent = `Bem-vindo, ${funcionario}!`;
});
