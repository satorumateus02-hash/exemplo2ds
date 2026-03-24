
    $("#Calcular").click(function(){

    var peso = parseFloat($("#peso").val());
    var altura = parseFloat($("#altura").val()); // altura em metros (ex: 1.83)

    // validação
    if(isNaN(peso) || isNaN(altura)){
        alert("Por favor, insira valores válidos!!");
        return;
    }

    var imc = peso / (altura * altura);
    

    // CLASSIFICAÇÃO COM IF/ELSE
    if(imc < 18.5){
        let mensagem = 0;
        mensagem = "Abaixo do peso";
    }
    else if(imc < 25){
        mensagem = "Normal";
    }
    else if(imc < 30){
        mensagem = "Sobrepeso";
    }
    else{
        mensagem = "Obesidade";
    }

    // EXIBIR RESULTADO
    $("#valordoimc").html(
        "Peso: " + peso + " kg <br>" +
        "Altura: " + altura + " m <br>" +
        "IMC: " + imc.toFixed(2) + " <br>" +
        "Classificação: " + mensagem
    );

});