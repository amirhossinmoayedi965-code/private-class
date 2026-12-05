const Amir = [1385, "Amir", true, 18.5];
for (let i = 0; i < Amir.length; i++) {
    console.log(Amir[i]);
}

const Hadi = [1352, 18, 40, 85, 1353, 1379];
const Amirhossin = []
for (let b = 0; b < Hadi.length; b++) {
    Amirhossin.push(Hadi[b] / 2);
}
console.log(Amirhossin);


function checkNumber(number) {
    if (number > 4) {
        console.log("سلام");
    } else if (number < 0) {
        console.log("بک اند")
    } else {
        console.log("خداحافظ")
    }
}
checkNumber(20);


function checknum(num) {
    if (num > 10) {
        return "بزرگ تر";
    } else if (num < 20) {
        return "کوچک تر"
    }
}
const e = checknum(60);
console.log(e);

