/*TASK M: 

Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin
 va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni
  kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];*/

function getSquareNumbers(numbers: number[]) {
    let result = [];

    for (let e of numbers) {
        result.push({
            number: e,
            square: e * e
        });
    }

    return result;
}

console.log(getSquareNumbers([1, 2, 3]));


/*TASK L: 

Shunday function yozing,
 u string qabul qilsin va string ichidagi hamma
  sozlarni chappasiga yozib va sozlar ketma-ketligini
   buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";*/

/*function reverseSentence(sentense: string) {
    let words = sentense.split(" ");
    let result = [];

    for (let word of words) {
        let reversed = "";

        for (let letter of word) {
            reversed = letter + reversed;
        }

        result.push(reversed);
    }

    return result.join(" ");
}

console.log(reverseSentence("we like coding!"));*/