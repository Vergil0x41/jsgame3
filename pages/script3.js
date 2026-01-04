var num = +prompt("Введите число: ")
var deg = +prompt("Введите степень: ")

var res = 1

for(let i = 0; i < deg; i++) {
    res *= num
}

alert("Ответ: " + res)
