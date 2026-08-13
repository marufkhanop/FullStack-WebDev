let num1 = 4
let num2 = 5
sum = document.getElementById("sum")

document.getElementById("num1").textContent = num1
document.getElementById("num2").textContent = num2

function add() {
    let newn = num1 + num2
    sum.textContent = newn
}

function sub() {
    let newm = num1 - num2
    sum.textContent = newm
}
function dev() {
    let newn = num1 / num2
    sum.textContent = newn
}
function mul() {
    let newn = num1 * num2
    sum.textContent = newn
}