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

console.log(null == noll);  // false
console.log(undefined == noll);  // false

const tomt = null;
console.log(null == tomt);  // true
console.log(undefined == tomt);  // true
console.log(null === tomt);  // true
console.log(undefined === tomt);  // false

let inmatning = undefined;
let resultat = inmatning ? "Truthy" : "Falsy";  // Falsy
console.log(resultat);

inmatning = "test";
resultat = inmatning ? "Truthy" : "Falsy";  // Truthy
console.log(resultat);

inmatning = "";
resultat = inmatning ? "Truthy" : "Falsy";  // Falsy
console.log(resultat);

inmatning = " ";
resultat = inmatning ? "Truthy" : "Falsy";  // Truthy
console.log(resultat);

inmatning = 32;
resultat = inmatning ? "Truthy" : "Falsy";  // Truthy
console.log(resultat);

inmatning = NaN;
resultat = inmatning ? "Truthy" : "Falsy";  // Falsy
console.log(resultat);

inmatning = null;
resultat = inmatning ? "Truthy" : "Falsy";  // Falsy
console.log(resultat);

inmatning = 19;
resultat = inmatning >= 20 ? "Större än 20" : "Mindre än 20";   // Mindre än 20
console.log(resultat);


/*

        Uppgift 3 Reflektion

        Efter att ha provat olika jämförelser med == och === så visar det sig att === (3x) kräver att värdena
        behöver vara exakt likadana medan == (2x) behöver ett värde som går att parsa eller konvertera. 
        Där av blir (3 === 3) = True men ('3' === 3) = false.
        och både (3 == 3) och ('3' == 3) = true.
        Vilket betyder om någonting som använder == blir false blir även användandet av === false.
        och om === blir true, då blir även == true.

        Nummervärden som räknas ut i en parentes anses som ett likadant värde som resultatet av parentesen
        ((1 + 1) === 2) = true.

        NaN bör inte användas i en jämförelse då den alltid resulterar i false.
        NaN betyder "Not a Number" och verkar inte ha någon sorts likhet till andra objekt och variabler
        NaN kan däremot användas för att kontrollera om något inte är ett nummer med "isNaN" funktionen där
        textsträngar och variabler kan kontrolleras vare sig de är nummer eller inte.

        (null == undefined) = true ; visar att ett värde som är tomt eller odefinerat är ungefär samma sak och
        kan användas för att kolla på samma ställe men
        (null === undefined) = false ; betyder att det finns skillnader på dom då de inte är exakt samma sak

        undefined används då en variabel inte har blivit tilldelat något värde och saknar värde, medan
        man kan tilldela variabler null för att se till att de inte har ett värde eller rensa värdet som variabeln har.

        Tenerary operatorn resulterar inte i true eller false utan truthy eller falsy då inmatningnen kontrolleras
        om den innehåller nåt eller inte. saker som en tom string "", null, undefined och NaN som inte innehåller nåt
        resulterar i falsy. Medan inmatningar som innehåller nåt som te.x " "(mellanrum), "test" eller 32 resulterar i truthy'
        Den kollar alltså om inmatning är tom eller inte. Där av truthy och falsy inte True och False.

        när man skriver tenerary operatorn "resultat = inmatning ? truthy : falsy" kan man ersätta truthy och falsy med
        stringar för att ändra utskriften som jag gjorde på rad 126-128.
*/


//          Uppgift 4

console.log(greet('William')); // Kan anropas övanför deklaration
// console.log(greeting('Kalle')); Kan inte anropas innnan deklaration
// console.log(arrowGreet('Mikaela')); Kan inte anropas innnan deklaration

let name = 'Peter';

console.log(name); // Skriver Peter

function greet (name){
    return "Hej " + name;
}

console.log(name); // Skriver Peter

const greeting = function(name){
    console.log(name); // Skriver ut funktionens name när funktionen körs
    return "Hejsan " + name;
}
console.log(name); // Skriver Peter

const arrowGreet = (name) => "Tjena " + name;

console.log(name); // Skriver Peter

const Emil = greet('Emil');

console.log(greet('William'));
console.log(greeting('Kalle'));
console.log(arrowGreet('Mikaela'));
console.log(Emil);

/*

            Uppgift 4 Reflektion

            Funktionsdeklarationen (rad 172-174) kan utföra vilken sorts kod som helst och kan antingen returnera något eller inte. 
            I detta fall när man ska skriva ut en redigerad sträng skulle jag ha valt
            funktionsuttrycket (rad 178-182) då man enkelt kan lagra strängen direkt i en variabel för att sen skriva ut den.
            Jag gjorde även en arrowfunktion (rad 184) som gör samma sak fast på bara en rad. det blir mycket mer kompakt men kan upplevas
            lite mer svårtolkad då jag tycker att det är enklare att förstå ett funktionsuttryck även fast det kräver mer kod.

            I början av uppgiften försökte jag anropa de tre skapade funktionerna innan de hade blivit deklarerade men bara funktionsdeklarationen
            gick att anropa övanför deklarationen. Detta är förmodligen pågrund av att man behöver lagra de andra funktionerna i en variabel som
            först måste deklareras.

            Alla tre funktioner har samma parameternamn 'name' och fungerar fortfarande. Detta är för att funktionens parameter prioriteras
            före tidigare varibler av samma namn. Detta betyder dock att man inte kan använda sig av 'name' variablen som har skapats
            utanför scope i funktionerna då den ersätts av parametern. I funktionsuttrycket skrev jag ut name som jag även gjorde runt funktionerna
            även den variablen blev ersatt av parametern och skrev ut Kalle istälet för Peter.

            En variabel är ett lagrat värde du namnger och kan använda senare.
            En parameter är en variabel som används inom en funktion som behöver ha ett värde för att funktionen ska fungera
            Ett argument är det värdet du stoppar in i funktionen som agerar som parameter i funktionen.

            Exempel:

            function minFunktion (parameter){
                const variabel = parameter * 2;
                return variabel;
            }

            minFunktion(Argument);

*/