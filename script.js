function calcular() {


    var metros = document.querySelector('input#altura')
    var kg = document.querySelector('input#peso')
    var res = document.querySelector('div#res')

    var pesoInformado = Number(kg.value)
    var alturaInformada = Number(metros.value)

    if (pesoInformado == 0 || alturaInformada == 0) {
        res.innerHTML = 'Preencha os campos de peso e altura corretamente!';
        res.style.color = 'white';
        return;
    }

    var imc = (pesoInformado / (alturaInformada * alturaInformada))

    if (imc < 18.5) {
        res.innerHTML = `<p>Com base na sua altura de <strong>${alturaInformada}m</strong> e seu peso de <strong>${pesoInformado}kg</strong> seu IMC é ${imc.toFixed(2)}. Você esta <strong>ABAIXO DO PESO.</strong></p>`;
        res.className = 'abaixo';
    } else if (imc >= 18.5 && imc <= 24.9) {
        res.innerHTML = `<p>Com base na sua altura de <strong>${alturaInformada}m</strong> e seu peso de <strong>${pesoInformado}kg</strong> seu IMC é ${imc.toFixed(2)}. Você esta no seu <strong>PESO NORMAL.</strong></p>`;
        res.className = 'normal';
    } else if (imc >= 25.0 && imc <= 29.9) {
        res.innerHTML = `<p>Com base na sua altura de <strong>${alturaInformada}m</strong> e seu peso de <strong>${pesoInformado}kg</strong> seu IMC é ${imc.toFixed(2)}. Você esta com <strong>SOBREPESO.</strong></p>`;
        res.className = 'sobrepeso';
    } else if (imc >= 30.0 && imc <= 39.9) {
        res.innerHTML = `<p>Com base na sua altura de <strong>${alturaInformada}m</strong> e seu peso de <strong>${pesoInformado}kg</strong> seu IMC é ${imc.toFixed(2)}. Você esta com <strong>OBESIDADE.</strong></p>`;
        res.className = 'obesidade';
    } else {
        res.innerHTML = `<p>Com base na sua altura de <strong>${alturaInformada}m</strong> e seu peso de <strong>${pesoInformado}kg</strong> seu IMC é ${imc.toFixed(2)}. Você esta com <strong>OBESIDADE GRAVE❌.</strong></p>`;
        res.className = 'obsGrave';
    }

}
