const prompt=require("prompt-sync")();
let edad;
edad=parseInt(prompt("ingresa la edad:"));
if (edad>=1&& edad<10) {
    console.log("infante");
}else if (edad>=10)
    