// Cadastro
const cadastro = document.getElementById("formCadastro");
if (cadastro) {
cadastro.addEventListener("submit", function(e) {
e.preventDefault();
alert("Cadastro realizado com sucesso!");
window.location.href = "index.html";
});
}

// Inscrição
const inscricao = document.getElementById("formInscricao");
if (inscricao) {
inscricao.addEventListener("submit", function(e) {
e.preventDefault();
alert("🔥 Inscrição Confirmada!");
window.location.href = "index.html";
});
}

