// FOR – números de 1 a 10
console.log("FOR - Números de 1 a 10");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// WHILE – números pares de 2 a 20
console.log("WHILE - Pares de 2 a 20");
let num = 2;
while (num <= 20) {
  console.log(num);
  num += 2;
}

// DO WHILE – pedir senha
let senha;

do {
  senha = prompt("Digite a senha:");
} while (senha !== "1234");

alert("Senha correta!");