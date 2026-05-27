// Q1
let nickname = 'ごっしー';
let age = 28;
console.log('私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。');

// Q2
let language = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];
console.log(`私の好きな言語は${language[0]}です。次は${language[3]}を勉強してみたいです。`);

// Q3
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);

// Q4
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];
console.log(playerList[1].favorites[1]);

// Q5
console.log((playerList[0].age+playerList[1].age+playerList[2].age)/playerList.length);

// Q6
function sayHello(){
  console.log('Hello');
}
sayHello()

const sayWorld = function() {
  console.log('World');
};
sayWorld();

// Q7
user.birthday = '2000-09-27';
user.sayHello = function() {
  console.log('Hello！');
};
user.sayHello();

// Q8
let calc = {};

calc.add = function(x,y){
  console.log(x + y);
}
calc.add(3,4);

calc.subtract = function(x,y){
  console.log(x - y);
}
calc.subtract(12,2);

calc.multiply = function(x,y){
  console.log(x * y);
}
calc.multiply(7,7);

calc.divide = function(x,y){
  console.log(x / y);
}
calc.divide(25,5);

// Q9
function remainder(x,y){
  return x%y;
}
console.log('5 を 3 で割った余りは ' + remainder(5,3) + ' です。');

// Q10
// xはfoo関数のスコープ内で定義されており、関数の外からは参照できないため。


// 応用Q1
console.log(Math.floor(Math.random()*10));

// 応用Q2-1
setTimeout(function(){console.log('Hello World!')},3000);

// 応用Q2-2
function printName(firstName, formatter) {
  console.log(formatter(firstName));
}
const addIntro = (name) => '私の名前は' + name + 'です。';
printName('小川',addIntro);

// 応用Q3
let num = 10;
if (num > 0) {
    // num が 0 より大きい場合
    console.log("num is greater than 0");
} else if (num < 0) {
    // num が 0 より小さい場合
    console.log("num is less than 0");
} else {
    console.log("num is 0");
}

// 応用Q4
const numbers = [];
for (let i = 0; i <= 99; i++) {
  numbers.push(i);
}
console.log(numbers);

// 応用Q5
let mixed = [4, '2', 5, '8', '9', 0, 1];
for (let i = 0; i < mixed.length; i++) {
  if (typeof mixed[i] !== "number") {
    console.log("not number");
  } else if (mixed[i] % 2 === 0) {
    console.log("even");
  } else {
    console.log("odd");
  }
}