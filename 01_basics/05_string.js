const name=`Uvesh`
const age=`23`
console.log(`my name is ${name} and my age is ${age}`)


const gameName = new String(`Uvesh-aka-abbas`)
console.log(gameName.charAt(3));
console.log(gameName.length)

const newString = gameName.substring(0, 4)
console.log(newString);

const anotherString = gameName.slice(-8, 4)
console.log(anotherString);

const newStringOne = "   Uvesh    "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-'))

console.log(url.includes('sundar'))

console.log(gameName.split('-'));