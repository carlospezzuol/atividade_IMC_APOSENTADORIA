function verificar() {
    let idade = Number(document.getElementById("idade").value);
    let contribuicao = Number(document.getElementById("contribuicao").value);
    let resultado = document.getElementById("resApos");

    if (idade >= 65 || contribuicao >= 30) {
        resultado.innerHTML = "✅ Você pode se aposentar.";
    } else {
        resultado.innerHTML = "❌ Você ainda não pode se aposentar.";
    }
}

function calcular() {
    let altura = Number(document.getElementById("altura").value);
    let peso = Number(document.getElementById("peso").value);
    let resultado = document.getElementById("resIMC");

    let imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc <= 24.9) {
        classificacao = "Peso normal";
    } else if (imc <= 29.9) {
        classificacao = "Sobrepeso";
    } else if (imc <= 34.9) {
        classificacao = "Obesidade grau I";
    } else if (imc <= 39.9) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III (mórbida)";
    }

    resultado.innerHTML =
        "IMC: " + imc.toFixed(2) + "<br>Classificação: " + classificacao;
}