// Script.js

//      Uppgift 2

console.log("Innan block");

// console.log(minLet)     - En let kan inte bli kallad på innan den deklareras
// console.log(minConst)   - En const kan inte bli kallad på innan den deklareras
console.log(minVar); //       Funkar men visas som 'undefined'

{
    console.log("Inne i block innan variabler skapats");

    // console.log(minLet)   - En let kan inte bli kallad på innan den deklareras
    // console.log(minConst) - En const kan inte bli kallad på innan den deklareras
    console.log(minVar); //     Funkar igen men fortfarande undefined

    // Deklarationer

    let minLet = "Jag är en let!";
    const minConst = "jag är en const!";
    var minVar = "Jag är en var!";

    console.log("Inne i block efter variabler skapats");

    console.log(minLet);    // Funkar
    console.log(minConst);  // Funkar
    console.log(minVar);    // Funkar
}

console.log("Efter block");

// console.log(minLet)   - En let kan inte bli kallad på utanför scope
// console.log(minConst) - En const kan inte bli kallad på utanför scope
console.log(minVar);   // En var fungerar forfarande utanför scope

/*
     Uppgift 2 reflketion

     let och const kan inte bli kallade på eller användas utanför scope medan var kan bli kallad på var som helst.

     let och const kan inte heller bli kallade på innan de har deklarerats
     medan var kan bli kallad på när som helst men innehåler undefined tills den deklareras

     innan blocket:
     ingenting deklarerat så let och const gör så att det blir error medan var innehåller undefined

     i blocket innan deklaration:
     återigen så blir det error då let och const inte är deklarerat. var innehåller fortfarande undefined

     i blocket efter deklaration:
     här funkar allt som det ska då allt är deklarerat och inom scope. Inget error

     efter blocket:
     alla variabler är deklarerade men eftersom det skrivs utanför scope av deklaration funkar inte
     let eller const och det blir error. Dock funkar var fortfarande utanför scope och innehåller "jag är en var!"

*/

//      Uppgift 3


console.log( (1 + 1) === 2); // true

console.log('32' == 32);  // true
console.log('32' === 32); // false

console.log(NaN == NaN); // false
console.log(NaN === NaN); // false
console.log(NaN == "Jag är inte ett nummer"); // false
const inteEttNummer = "hej";// false 
console.log(NaN == inteEttNummer);  // false 
console.log(NaN == 2); // false
console.log(NaN == undefined); // false
console.log(isNaN(NaN)); //true
console.log(isNaN("Jag är inte ett nummer")); //true
console.log(isNaN(inteEttNummer));  //true
console.log(isNaN(3)); // false


const inget = "";
const noll = 0;
console.log(null == undefined); //true
console.log(null === undefined); // false 
console.log(null == inget); // false 
console.log(undefined == inget); // false 
console.log(null == noll)  // false
console.log(undefined == noll)  // false

