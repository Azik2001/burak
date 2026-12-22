/*TASK L: 

Shunday function yozing,
 u string qabul qilsin va string ichidagi hamma
  sozlarni chappasiga yozib va sozlar ketma-ketligini
   buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";*/

function reverseSentence(sentense: string) {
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

console.log(reverseSentence("we like coding!"));