var vitorias = parseInt(prompt());
var derrotas = parseInt(prompt());
var ranking = 0;

function calculoRanking(vitorias,derrotas) {
    return ranking = vitorias - derrotas;
}

calculoRanking(vitorias, derrotas);
console.log(calculoRanking(vitorias, derrotas));

if (vitorias <= 10) {
   msg = (`O Herói tem saldo de ${ranking} está no nível de Ferro`);
} else {
    if (vitorias>10 && vitorias<=20){
        msg = (`O Herói tem saldo de ${ranking} está no nível de Bronze`);
    }else{
        if (vitorias>20 && vitorias<=50) {
            msg =(`O Herói tem saldo de ${ranking} está no nível de Prata`);
        }else{
            if (vitorias>50 && vitorias<=80) {
                msg =(`O Herói tem saldo de ${ranking} está no nível de Ouro`);
            }else{
                if (vitorias>80 && vitorias<=90) {
                    msg =(`O Herói tem saldo de ${ranking} está no nível de Platina`);
                }else{
                    if (vitorias>90 && vitorias<=100) {
                        msg =(`O Herói tem saldo de ${ranking} está no nível de Ascendente`);
                    }else{
                        msg = (`O Herói tem saldo de ${ranking} está no nível de Radiante`);
                    }
                }
            }
        }
    }
}
alert(msg);
console.log(msg);