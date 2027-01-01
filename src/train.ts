/*TASK Q:

Shunday function yozing, u 2 ta parametrga ega bo'lib
birinchisi object, ikkinchisi string bo'lsin.
Agar qabul qilinayotgan ikkinchi string, objectning
biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda*/

function hasProperty(obj: object, property: string): boolean {
    return Object.prototype.hasOwnProperty.call(obj, property);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); 




/*TASK P:

Parametr sifatida yagona object qabul qiladigan function yozing.
Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]*/

/*function objectToArray(obj: object): any[][] {
    return Object.entries(obj);
}

console.log(objectToArray({ a: 10, b: 20 }));*/




/*TASK O:

Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
Qolganlari nested bo'lib yoki type'lari number emas.*/


/*function calculateSumOfNumbers(arr: any[]) {
    let sum = 0;

    for (let value of arr) {
        if (typeof value === "number") {
            sum += value;
        }
    }

    return sum;
}

console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));*/



/* Project Standards:
- Logging standards
- Naming standards:
function, method, variable => CAMEL
class => PASCAL
folder => KEBAB
css => SNAKE
- Error handling

*/

/**
 Traditional Api
 Rest Api
 GraphQL Api
 ...
 */



/*TASK N:

Shunday function yozing,
 u string qabul qilsin va string palindrom yani togri oqilganda ham,
  orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;*/


function palindromCheck(suz: string) {
    let reversed = "";

    for (let letter of suz) {
        reversed = letter + reversed;
    }

    return suz === reversed;
}

console.log(palindromCheck("dad"));
console.log(palindromCheck("son"));




/*TASK M: 

Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin
 va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni
  kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];*/

/*function getSquareNumbers(numbers: number[]) {
    let result = [];
    for (let e of numbers) {
        result.push({
            number: e,
            square: e * e
        });
    }
    return result;
}
console.log(getSquareNumbers([1, 2, 3]));*/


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