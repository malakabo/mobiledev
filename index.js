//2
function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }
  console.log(a); 
  console.log(b); 
}
testScope();
//Il affiche la valeur de a, car var → a une portée de fonction.
//let → a une portée de bloc (délimitée par { }) 
// b n’existe plus en dehors du if, d’où l’erreur.

//3
function sayHello(name) { 
return `Bonjour ${name}`; 
} 
const sayHelloArrow = (name) => `Bonjour ${name}`; 
console.log(sayHello("Ali"));
console.log(sayHelloArrow("Sara"));
//Les deux fonctions font la même chose,
// il affiche les noms correctement.

//4
const person = { 
  name: "Sara", 
  sayHello: function () { 
    console.log("Bonjour " + this.name); 
  }, 
  sayHelloArrow: () => { 
    console.log("Bonjour " + this.name); 
  }, 
}; 
person.sayHello(); 
person.sayHelloArrow();
//Il affiche "Bonjour Sara" car this fait référence à l’objet person.
//La fonction fléchée n’a pas son propre this,
// donc this.name est indéfini.


import message, { PI, carre } from "./mathUtils.js"; 
 
message(); //  Module mathUtils chargé ! 
console.log("PI =", PI); 
console.log("Carré de 5 =", carre(5)); 
//5
const fruits = ["pomme", "banane", "orange"]; 
fruits.push("kiwi"); 
fruits.pop(); 
console.log(fruits);
//[ 'pomme', 'banane', 'orange' ]

//6
const nums = [1, 2, 3, 4, 5];

console.log(nums.map(n => n * 2));
console.log(nums.filter(n => n % 2 === 0));
console.log(nums.reduce((sum, n) => sum + n, 0));
//[ 2, 4, 6, 8, 10 ]
//[ 2, 4 ]
//15

//7
console.log(nums.find(n => n > 3));
console.log(nums.some(n => n < 0));
console.log(nums.every(n => n > 0));
//4
//false
//true

//8
const user = { id: 1, name: "Ali", city: "Rabat" };

const { name, city } = user;
console.log(`${name} habite à ${city}`);

const { name: fullName, ...rest } = user;
console.log(fullName);
console.log(rest);
//Ali habite à Rabat
//Ali
//{ id: 1, city: 'Rabat' }

//9
const p = new Promise((resolve) => { 
  setTimeout(() => resolve("Opération terminée !"), 2000); 
}); 
 
p.then(result => console.log(result));
// Opération terminée ! (après 2 secondes)

//10
async function getUsers() { 
  try { 
    const res = await 
fetch("https://jsonplaceholder.typicode.com/users"); 
    const data = await res.json(); 
    console.log(data); 
  } catch (e) { 
    console.error("Erreur :", e.message); 
  } 
} 
 
getUsers();
// Affiche la liste des utilisateurs ou une erreur en cas de problème.

//11
const nam = "Nadia"; 
const hour = new Date().getHours(); 
console.log(`Bonjour ${nam}, il est ${hour}h`);
// Bonjour Nadia, il est XXh

//12
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));
//[ 1, 2, 3, 4 ]
//10

const settings = { theme: null }; 
console.log(settings.theme ?? "light"); // light 
const user2 = { profile: { email: "x@y.com" } }; 
console.log(user2.profile?.email); // x@y.com 
console.log(user2.address?.city);  // undefined 
//light
//x@y.com

//13
const produits = [ 
{ nom: "Lait", prix: 10, expireLe: "2025-12-01" }, 
{ nom: "Yaourt", prix: 5, expireLe: "2024-01-01" }, 
{ nom: "Jus", prix: 8, expireLe: "2026-02-15" }, 
]; 
const aujourdHui = new Date(); 
const valides = produits.filter(p => new Date(p.expireLe) > 
aujourdHui); 
const total = valides.reduce((s, p) => s + p.prix, 0); 
console.log("Produits valides :", valides); 
console.log("Total :", total, "DH");
// Produits valides : [ { nom: 'Lait', prix: 10, expireLe: '2025-12-01' }, { nom: 'Jus', prix: 8, expireLe: '2026-02-15' } ]
// Total : 18 DH








