// lista onde ficam guardados os lancamentos
var lista = [];

// se ja tiver coisa salva, pega de volta
if (localStorage.getItem("lista") != null) {
  lista = JSON.parse(localStorage.getItem("lista"));
}

// funcao para adicionar
function adicionar() {
  var descricao = document.getElementById("descricao").value;
  var valor = Number(document.getElementById("valor").value);
  var tipo = document.getElementById("tipo").value;

  // validacao (confere se preencheu certo)
  if (descricao == "") {
    alert("Digite a descrição!");
    return;
  }
  if (valor <= 0) {
    alert("Digite um valor maior que 0!");
    return;
  }

  // cria o lancamento
  var item = {
    descricao: descricao,
    valor: valor,
    tipo: tipo
  };

  lista.push(item);

  // salva no localStorage
  localStorage.setItem("lista", JSON.stringify(lista));

  // limpa os campos
  document.getElementById("descricao").value = "";
  document.getElementById("valor").value = "";

  mostrar();
}

// funcao para excluir
function excluir(posicao) {
  lista.splice(posicao, 1);
  localStorage.setItem("lista", JSON.stringify(lista));
  mostrar();
}

// funcao que mostra tudo na tela
function mostrar() {
  var texto = "";
  var receitas = 0;
  var despesas = 0;

  for (var i = 0; i < lista.length; i++) {
    var cor = "verde";
    if (lista[i].tipo == "despesa") {
      cor = "vermelho";
      despesas = despesas + lista[i].valor;
    } else {
      receitas = receitas + lista[i].valor;
    }

    texto = texto + "<div class='item'>" +
      lista[i].descricao + " - <span class='" + cor + "'>R$ " + lista[i].valor.toFixed(2) + "</span>" +
      "<button onclick='excluir(" + i + ")'>X</button>" +
      "</div>";
  }

  if (lista.length == 0) {
    texto = "Nenhum lançamento ainda.";
  }

  document.getElementById("lista").innerHTML = texto;
  document.getElementById("receitas").innerText = "R$ " + receitas.toFixed(2);
  document.getElementById("despesas").innerText = "R$ " + despesas.toFixed(2);
  document.getElementById("saldo").innerText = "R$ " + (receitas - despesas).toFixed(2);
}

// roda quando abre a pagina
mostrar();
