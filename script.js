//1
const fruits = ["mango", "pear", "watermelon", "peach"];
let string = "";
for (let i = 0; i < fruits.length; i++) {
  string += `${fruits[i]}, `;
}
console.log(string);
console.log(fruits.join(", "));

//2
const cards = [
  "Карточка-1",
  "Карточка-2",
  "Карточка-3",
  "Карточка-4",
  "Карточка-5",
];

if (cards.indexOf("Карточка-3") === 2) {
  const cardToRemove = cards.splice(2, 1);
}
console.log(cards);

cards.splice(4, 0, "Карточка-6");
console.log(cards);

cards.splice(2, 0, "Карточка-4");
console.log(cards);
cards.splice(2, 1, "Карточка-3");
console.log(cards);
