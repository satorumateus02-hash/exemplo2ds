$("#calcular").click(function () {
    //recebendo dados da interface
    let n1 = parseInt($("#n1").val());
    let n2 = parseInt($("#n2").val());
    let operacao = $("input[name='operacao']:checked").val();

    // (verificação)
    let verificar = $("input[name='verificar']:checked").val();

    //chamando a função calcular
    let resultado = calcular(n1, n2, operacao);

    //  (texto final)
    let texto = "Resultado: " + resultado;

    // (validação)
    if (isNaN(n1) || isNaN(n2)) {
        $("#resultado").html("Digite números válidos!");
        return;
    }

    // (verificações)
    if (verificar == "par") {
        let verificapar = 0;

        if (n1 % 2 == 0) {
            verificapar = "Par"
        $("#resultado").html("Resultado: " + resultado + "<br>O 1º número é " + verificapar );
        } else {
            verificapar = "Ímpar"
            $("#resultado").html("Resultado: " + resultado + "<br>O 1º número é " + verificapar);
        }

    } 

    else if (verificar == "posneg") {
         let mensagem = 0;

        if (n1 > 0) {
            mensagem = "positivo";
        $("#resultado").html("Resultado: " + resultado + "<br>O 1º número é " + mensagem );

        } else if (n1 < 0) {
            mensagem = "negativo";
        $("#resultado").html("Resultado: " + resultado + "<br>O 1º número é " + mensagem );
        } else {
            mensagem = "zero";
        $("#resultado").html("Resultado: " + resultado + "<br>O 1º número é " + mensagem );
        }
    }


});

function limpar() {
    $("#n1").val("");
    $("#n2").val("");
    $("#n1").focus();
    $("input[name='operacao']").prop("checked", false);
    $("input[name='verificar']").prop("checked", false); 
    $("#resultado").html("Resultado: ");
}

function calcular(n1, n2, operacao) {
    let resultado = 0;

    if (operacao == "soma") {
        resultado = n1 + n2;
    } else if (operacao == "sub") {
        resultado = n1 - n2;
    } else if (operacao == "mult") {
        resultado = n1 * n2;
    } else if (operacao == "div") {
        if (n2 != 0) {
            resultado = n1 / n2;
        } else {
            return "Erro divisão por zero!!!";
        }
    }

    switch (operacao) {
        case "soma":
            resultado = n1 + n2;
            break;
        case "sub":
            resultado = n1 - n2;
            break;
        case "mult":
            resultado = n1 * n2;
            break;

        case "div":
            if (n2 != 0) {
                resultado = n1 / n2;
            }
            break;
    }

    return resultado;
}

    