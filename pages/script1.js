var num = +prompt("Введите число:")

for(let i = 1; i <= num; i++) {
    if(i == 1){
        console.log(i + " banana");
    }else if(i > 1) {
        console.log(i + " bananas");
    }else {
        console.log("Что-то пошло не так!");
    }
}
