const salvarBtn = document.getElementById("salvar");
const listaNotas = document.getElementById("listaNotas");

salvarBtn.addEventListener("click", function() {
  const titulo = document.getElementById("titulo").value;
  const conteudo = document.getElementById("conteudo").value;

  if(titulo && conteudo){
    const li = document.createElement("li");
    li.innerHTML = `<strong>${titulo}</strong><br>${conteudo}`;
    listaNotas.appendChild(li);

    // Limpar campos
    document.getElementById("titulo").value = "";
    document.getElementById("conteudo").value = "";
  } else {
    alert("Preencha título e conteúdo!");
  }
});
