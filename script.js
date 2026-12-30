const naam = prompt("Enter your name:");

let luckyNum = [12, 10, 7, 2, 1, 0];

let userNum = Math.floor(Math.random() * 13);
console.log("Name:", naam.toUpperCase());
console.log("Lucky Number:", userNum);


if (userNum === luckyNum[0]) {
    console.log("🎉Congratulations,You are a winner!🎉🥳");

    console.log("YOU WIN 5000 Rs!!");
}
else if (userNum === luckyNum[1]) {
    console.log("Amazing🥳!!!");

    console.log("YOU WIN 3000 Rs!!");
}
else if (userNum === luckyNum[2]) {
    console.log("Superb!🤞");

    console.log("YOU WIN 2000 Rs");
}
else if (userNum === luckyNum[3]) {
    console.log("Good job😊");
    console.log("YOU WIN 1000 Rs");
}
else if (userNum === luckyNum[4]) {
    console.log("Well Played👍");
    console.log("YOU WIN 500 Rs");
}
else if (userNum === luckyNum[5]) {

    console.log("YOU WIN 400");
}
else if (userNum === luckyNum[6]) {
    console.log("Well Played");
    console.log("YOU WIN 100 Rs");
}
else {
    console.log("NO PRIZE 😔");
    console.log("Try Next Time");


}


