// console.log (`Hello`);
// console.log (`I like pizza!`);

// window.alert (`This is an alert!`); 
// window.alert (`I like pizza!`); 

//document.getElementById("myH1").textContent = `Hello`;
//document.getElementById("myP").textContent = `I like pizza`; 
//Ovo je komentar


//let age = 123;
//let price = 10.99;
//let gpa = 2.1;

//let favouriteFood = "pizza"; 

/*let fullName = "Bro Code"; 
let age = 25; 
let student = true; 

document.getElementById("p1").textContent = `Your name is ${fullName}.`; 
document.getElementById("p2").textContent = `You are ${age} years old.`; 
document.getElementById("p3").textContent = student; */

/*let username; 
username = window.prompt("What's your username?"); 
console.log(username); */

/*let username; 
document.getElementById("mySubmit").onclick = function(){
  username = document.getElementById("myText").value; 
  document.getElementById("myH1").textContent = `Hello ${username}`; 
}*/

/*let age = window.prompt("How old are you?");
age = Number(age); 
age += 1; 
console.log(age);
console.log(age, typeof age);*/

/*let x; 
let y; 
let z;

x = Number(x); 
y = String(y);
z = Boolean (z); 

console.log (x, typeof x); 
console.log (y, typeof y); 
console.log (z, typeof z); 
*/

/* const pi = 3.14;
let r; 
let c; */

/* r = window.prompt (`Unesi radijus kruga`); 
r = Number(r); 
c = 2 * pi * r; */

/* document.getElementById("mySubmit").onclick = function(){
  r = document.getElementById("myText").value;
  r = Number(r);
  c = 2 * pi * r;
  document.getElementById("myH3").textContent = c + "cm";
} */

//Counter program
/* const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countLabel = document.getElementById("countLabel");
let count = 0;

increaseBtn.onclick = function(){
  count++;
  countLabel.textContent = count;
}

decreaseBtn.onclick = function(){
  count--;
  countLabel.textContent = count;
}

resetBtn.onclick = function(){
  count= 0;
  countLabel.textContent = count;
} */

/* let x = 3.21; 
let y = 2;
let z = 1; */

//z = Math.round(x);
//z = Math.floor(x);
//z = Math.ceil (x);
//z = Math.trunc(x);
//z = Math.pow(x, y);
//z = Math.sqrt(x);
//z = Math.log(x);
//z = Math.sin(x);
//z = Math.cos(x);
//z = Math.abs(x);
//z = Math.sign(x);
//console.log (z); 
/* let max = Math.max(x,y,z);
console.log (max); */

/* const min = 50;
const max = 100;

let randomNum = Math.floor(Math.random() * (max - min)) + min;
console.log (randomNum); */

/* const myButton = document.getElementById("myButton");
const label1 = document.getElementById("label1");
const label2 = document.getElementById("label2");
const label3 = document.getElementById("label3");

const min = 1;
const max = 6;
let randomNum1;
let randomNum2;
let randomNum3;

myButton.onclick = function(){
  randomNum1 = Math.floor(Math.random() * (max - min)) + min;
  randomNum2 = Math.floor(Math.random() * (max - min)) + min;
  randomNum3 = Math.floor(Math.random() * (max - min)) + min;

  label1.textContent = randomNum1;
  label2.textContent = randomNum2;
  label3.textContent = randomNum3;
} */
/* 
const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const resultElement = document.getElementById("resultElement");
let age = 0;

mySubmit.onclick = function(){

  age = myText.value;
  age = Number(age);

  if (age>=100){
    resultElement.textContent = `You are too old to enter this site.`;
  }
  else if (age == 0){
    resultElement.textContent = "You can't enter.";
  }
  else if (age>=18){
    resultElement.textContent = "You are old enough.";
  }
  else if(age<0){
    resultElement.textContent = "You age can't be below 0.";
  }
  else{
    resultElement.textContent = "You must be 18+ to enter this site.";
  }
} */

/* const myCheckBox = document.getElementById("myCheckBox");
const visaBtn = document.getElementById("visaBtn");
const masterCardBtn = document.getElementById("masterCardBtn");
const payPalBtn = document.getElementById("payPalBtn");
const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

mySubmit.onclick = function(){

  if (myCheckBox.checked){
    subResult.textContent = `You are subscribed`;
  }else{
    subResult.textContent = "You are not subscribed";
  }

  if(visaBtn.checked){
    paymentResult.textContent = "You are paying with Visa";
  }
  else if(masterCardBtn.checked){
    paymentResult.textContent = "You are paying with MasterCard"
  }
  else if(payPalBtn.checked){
    paymentResult.textContent = "You are paying with Paypal";
  }
  else {
    paymentResult.textContent = "You must select a payment type";
  }

} */
/* let age = 21;
let message = age >= 18 ? "You are an adult." : "You are a minor."

console.log (message); */

/* let purchaseAmount = 120;
let discount = purchaseAmount >= 100 ? 10 : 0;
console.log(`Your total is $${purchaseAmount - purchaseAmount * (discount/100)}`); */

/* let testScore = 82;
let letterGrade;

switch(true){
  case testScore >= 90:
    letterGrade ="A";
    break;
  
  case testScore >= 80:
      letterGrade = "B";
      break;

  default:
      letterGrade = "F";
}
console.log(letterGrade); */

/* let username = "BroCode"; */
/* console.log (username.charAt(3));
console.log (username.length); */
/* username = username.toLowerCase(); */
/* username = username.repeat(2); */
/* let result = username.endsWith(" "); */
/* let result = username.includes(" ");
console.log(result); */

/* let phoneNumber = "123-456-789";
phoneNumber = phoneNumber.replaceAll("-","/");
phoneNumber= phoneNumber.padEnd(15,"0");
console.log(phoneNumber); */

/* const fullName = "Broseph Code"; */
/* let firstName = fullName.slice(0,3);
let lastName = fullName.slice(4,8);
let firstChar = fullName.slice(0,1);
let lastChar = fullName.slice(-2); */
/* let firstName = fullName.slice(0, fullName.indexOf(" "));
let lastName = fullName.slice(fullName.indexOf(" ")+1);
console.log(firstName);
console.log(lastName);
console.log(lastChar);  */

/* const email = "Bro1@gmail.com";
let username = email.slice (0, email.indexOf("@"));
let extension = email.slice (email.indexOf("@")+1);

console.log(username);
console.log(extension); */

/* let username = window.prompt("Enter your username: "); */

/* username = username.trim();
let letter = username.charAt(0);
letter = letter.toUpperCase();

let extraChars = username.slice(1);  
extraChars = extraChars.toLowerCase();
username = letter + extraChars; */

/* username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase();
console.log(username); */

/* const PI = "3.14";
if (PI !== "3.14"){
  console.log("That is PI");
}
else{
  console.log("That is NOT PI");
} */

/* let username = "";

do{
  username = window.prompt(`Enter your name`);
} while((username === "" || username === null));

console.log (`Hello ${username}`); */

/* let loggedIn = false;
let username;
let password;

do{
  username = window.prompt(`Enter your username`);
  password = window.prompt(`Enter your password`);

  if (username === "Antun" && password === "aa"){
    loggedIn = true;
    console.log("You are logged in.");
  }
  else{
    console.log ("Invalid credentials! Pokusaj opet");
  }
}while(!loggedIn) */

/* for (let i=10; i>0; i--){
  console.log(i);
}
console.log ("sretna nova 2026"); */

/* for (let i = 1; i <= 20; i++){
  if (i == 13){
    continue;
  }
  else{
    console.log(i);
  }
} */

/* const minNum = 1;
const maxNum = 100;
const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

let attempts = 0;
let guess;
let running = true;

while(running){
  guess = window.prompt(`Guess a number between ${minNum} - ${maxNum}`);
  guess = Number(guess);
  //console.log(typeof guess, guess);
  if(isNaN(guess)){
    window.alert("Please enter a number");
  }
  else if(guess < minNum || guess > maxNum){
    window.alert("Please enter a valid number");
  }
  else{
    attempts++;
    if (guess < answer){
      window.alert("TOO LOW! TRY AGAIN!");
    }
    else if(guess > answer){
      window.alert("TOO HIGH! TRY AGAIN!");
    }
    else{
      window.alert(`Correct!. The answer was ${answer}. It took you ${attempts} attempts.`);
      running = false;
    }
  }
}
 */

/* function happyBirthday(username, age){
  console.log ("Happy birthday");
  console.log ("Happy birthday to you");
  console.log ("Happy birthday dear you");
  console.log (`Happy birthday dear ${username}`);
  console.log (`You are ${age} years old`);
}

happyBirthday("BroCode", 25);
happyBirthday("Spongebob", 30); */

/* function add(x,y){
  return x + y;
}

function isEven(number){
  return number % 2 === 0 ? true : false;
}

function isValidEmail(email){
  return email.includes("@") ? true : false;
}

console.log(isValidEmail("Bro@fake.com")); */

/* let x= 3;
function1();

function function1(){
  let x= 1;
  console.log(x);
}

function function2(){
  let x = 2;
  console.log(x);
} */


//fruits.push("coconut");
//fruits.pop(); 
//fruits.unshift("mango");
//fruits.shift();

/* console.log(fruits[0]); 
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]); */

/* let numOfFruits = fruits.length; 
let index = fruits.indexOf("mango");  */
//console.log (numOfFruits);
//console.log(index); 

/* for (let i = fruits.length - 1; i>=0; i--){
  console.log(fruits[i]); 
}
 */

/* fruits.sort().reverse(); 

for (let x of fruits){
  console.log(x); 
} */

/* let numbers = [1,2,3,4,5];
let maximum = Math.max(...numbers); 
let minimum = Math.min(...numbers); 
console.log(maximum, minimum); */

/* let username = "Bro Code"; 
let letters = [...username].join("-"); 
console.log (letters);  */

/* let fruits = ["apple", "orange", "banana"]; 
let vegetables = ["carrots", "celery", "potatoes"]; 

let foods = [...fruits, ...vegetables, "eggs", "milk"]; 
console.log(foods);  */

/* function openFridge(...foods){
  console.log(...foods); 
}

function getFood(...foods){
  return foods; 
}

const food1 = "pizza"; 
const food2 = "burger"; 
const food3 = "hotdog"; 
const food4 = "sushi"; 

//openFridge(food1, food2, food3, food4); 

const foods = getFood(food1, food2, food3, food4); 
console.log(foods);  */

/* function sum(...numbers){
  let result = 0; 
  for(let number of numbers){
    result += number; 
  }
  return result; 
}

function getAverage(...numbers){
  let result = 0; 
  for(let number of numbers){
    result += number; 
  }
  return result / numbers.length; 
}

const total = getAverage(75,100,34,65); 
console.log (`Your total is $${total}`);  */

/* function combineString(...strings){
  return strings.join(" "); 
}

const fullName = combineString ("Mr.", "Spongebob", "Square"); 
console.log(fullName); */

/* hello(wait);

function hello(callback){
  console.log("Hello");
  callback();
}

function wait(){
  console.log("Wait");
}

function leave(){
  console.log("Leave");
}

function goodbye(){
  console.log("Goodbye");
}
 */

/* sum(displayPage, 1, 2);

function sum(callback, x, y){
  let result = x + y;
  callback(result);
}

function displayConsole(result){
  console.log(result);
}

function displayPage(result){
  document.getElementById("myH1").textContent = result;
} */
/* 
let numbers = [1,2,3,4,5];

//numbers.forEach(double);
numbers.forEach(square);
//numbers.forEach(triple);

numbers.forEach(display);

function double(element, index, array){
  array[index] = element * 2;
}

function triple(element, index, array){
  array[index]= element * 3;
}

function square (element, index, array){
  array[index] = Math.pow(element,2);
}

function display(element){
  console.log(element);
}
 */
/* 
let fruits = ["apple", "orange", "banana", "coconut"];

fruits.forEach(capitalize);
fruits.forEach(display);

function upperCase(element,index,array){
  array[index] = element.toUpperCase();
}

function capitalize(element,index,array){
  array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}

function display(element){
  console.log(element);
} */

/* const numbers = [1,2,3,4,5];
const squares = numbers.map(square);

console.log(squares);

function square(element){
  return Math.pow(element,2);
} */

/* const students = ["Spongebob", "Patrick", "Squidward", "Sandy"];
const studentsUpper = students.map(upperCase);

console.log(studentsUpper);

function upperCase(element){
  return element.toUpperCase();
} */

/* const dates = ["2025-15-1", "2026-7-8"];
const formattedDates = dates.map(formatDates);

console.log(formattedDates);

function formatDates(element){
  const parts = element.split("-");
  return `${parts[1]}/${parts[2]}/${parts[0]}`;
} */

/* let numbers = [1, 2, 3, 4, 5, 6, 7];
let evenNums = numbers.filter(isEven);
console.log(evenNums);

function isEven(element){
  return element % 2 === 0;
} */

/* const ages = [16,17,18,19,20,60];
const x = ages.filter(isAdult);
console.log (x);

function isAdult(element){
  return element >= 18;
} */

/* const words = ["apple", "orange", "banana", "kiwi", "pomegranate", "coconut"];
const shortWords = words.filter(getShortWords);

console.log(shortWords);

function getShortWords(element){
  return element.length <= 6;
} */

/* const prices = [78, 30, 5, 10, 25, 15];

const total = prices.reduce(sum);

console.log(`$${total.toFixed(2)}`); 

function sum(accumulator, element){
  return accumulator + element;
} */

/* const grades = [78, 30, 5, 10, 25, 15];
const maximum = grades.reduce(getMax);

console.log(maximum);

function getMax(accumulator,element){
  return Math.max (accumulator,element);
} */


/* const hello = function(){
  console.log("Hello");
}

hello(); */

/* function hello(){
  console.log("Hello");
}

setTimeout(hello, 3000); */

/* setTimeout (function(){
  console.log("Hello");
},3000)
 */

/* const numbers = [1, 2, 3, 4, 5, 6];

const squares = numbers.map(function square(element){
  return Math.pow(element,2);
});
console.log (squares); */
/* const numbers = [1, 2, 3, 4, 5, 6];

const cubes = numbers.map(function (element){
  return Math.pow(element,3);
});

const evenNums = numbers.filter(function(element){
  return element % 2 === 0;
});

const total = numbers.reduce(function(accumulator, element){
  return accumulator + element;
})

console.log (total); */

/* function hello(){
  console.log("Hello");
}
hello(); */

/* const dada = function(){
  console.log("Hello");
}
dada();
 */
/* const hello = (name, age) =>  {console.log(`Your name is ${name}`)
                          console.log(`You are ${age} years old`)};
hello("Antun", 25); */

/* setTimeout(function(){
  console.log("Hello");
}, 3000);

setTimeout( () =>  console.log("Hello"), 3000); */

/* const numbers = [1, 2, 3, 4, 5, 6];

const squares = numbers.map((element) => Math.pow(element,2));
const evenNums = numbers.filter((element) =>element % 2 === 0);
const total = numbers.reduce((accumulator, element) => accumulator + element);

console.log (total); */

/* const person1 = {

  firstName: "Spongebob",
  lastName: "SquarePants",
  age: 30,
  isEmployed: true,
  sayHello: () => {console.log("Hi! I'm Spongebob")},
  eat: function(){console.log("I'm eating pizza")},
}
const person2 = {
  firstName: "Patrick",
  lastName: "Star",
  age: 42,
  isEmployed: true,
} */

/* console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.age);

console.log(person2.firstName);
console.log(person2.lastName);
console.log(person2.age); */
/* person1.sayHello();
person1.eat(); */

/* const person1 = {
  name: "Spongebob",
  favFood: "hamburgers",
  sayHello: function() {console.log(`Hi! I am ${this.name}`)},
  eat: function() {console.log(`${this.name} is eating ${this.favFood}`)},
}
const person2 = {
  name: "Patrick",
  favFood: "pizza",
  sayHello: function() {console.log(`Hi! I am ${this.name}`)},
  eat: function() {console.log(`${this.name} is eating ${this.favFood}`)},
}
person1.eat();
console.log (`${person1.favFood}`);
person2.eat();
 */
/* function Car(a, model, year, color){
  this.make = a,
  this.model = model,
  this.year = year,
  this.color = color,
  this.drive = function(){console.log(`You drive the ${this.model}`)};
}

const car1 = new Car("Ford", "Mustang", 2026, "red");
const car2 = new Car ("Chevrolet", "Camaro", 2025, "blue");
console.log(car1.make);
console.log(car1.model);
console.log(car1.year);
console.log(car1.color);

console.log(car2.model);
car1.drive();
car2.drive();
 */

/* class Product{
  constructor(a, b, c){
    this.name = a;
    this.price = b;
    this.salesTax = c;
  }
  displayProduct(){ //unutar klase ne treba function rijec
    console.log(`Product: ${this.name}`);
    console.log(`Price: ${this.price.toFixed(2)}`);
    console.log(`Sales tax: ${this.salesTax}`);
  }
  calculateTotal(){
    return this.price + (this.price * this.salesTax);
  }

}
const product1 = new Product("Shirt", 19.99, 0.05);
const product2 = new Product("Pants", 5.50, 0.05);
product1.displayProduct();

const total = product1.calculateTotal();
console.log(`Total price with tax: $${total.toFixed(2)}`); */

/* class MathUtil{ //unutar klase ne pise se let ili const osim ako nije u funkciji 
  static PI = 3.14159;
  static getDiameter(radius){
    return radius * 2;
  }
  static getCircumference(radius){
    return 2 * this.PI * radius;
  }
}
console.log(MathUtil.PI);
console.log(MathUtil.getDiameter(10));
console.log(MathUtil.getCircumference(10)); */

/* class User{
  static userCount = 0;
  constructor(username){
    this.username = username;
    User.userCount++;
  }
  static getUserCount(){
    console.log(`There are ${User.userCount} users on this site.`);
  }
  sayHello(){
    console.log(`Hello, my username is ${this.username}`);
  }
}
const user1 = new User("Antun");
const user2 = new User ("Karlo");
console.log(user1.username);
console.log(user2.username);
user1.sayHello();
User.getUserCount(); */

/* class Animal{
  alive = true;

  eat(){
    console.log(`This ${this.name} is eating`);
  }
  sleep(){
    console.log(`This ${this.name} is sleeping`);
  }

}
class Rabbit extends Animal{
  name = "rabbit";
  run(){
    console.log(`This ${this.name} is running`);
  }
}
class Fish extends Animal{
  name = "fish";
  swim(){
    console.log(`This ${this.name} is swimming`);
  }
}

const rabbit = new Rabbit();
const fish = new Fish();
console.log(rabbit.alive);
rabbit.eat();
rabbit.sleep();
rabbit.run();
fish.swim(); */

/* class Animal{

  constructor (name, age){
    this.name = name;
    this.age = age;
  }
  move(speed){
    console.log(`The ${this.name} moves at speed of ${speed}mph`);
  }
}
class Rabbit extends Animal{

  constructor (name, age, runSpeed){
    super(name, age);
    this.runSpeed = runSpeed;  
  }
  run(){
    console.log(`This ${this.name} can run`);
    super.move(this.runSpeed);
  }
}
class Fish extends Animal{

  constructor (name, age, swimSpeed){
    super(name, age);
    this.swimSpeed = swimSpeed;
  }
  swim(){
    console.log(`This ${this.name} can swim`);
    super.move(this.swimSpeed);
  }

}
const rabbit = new Rabbit("rabbit", 1, 25);
const fish = new Fish("fish", 2, 12);

console.log(rabbit.name);
console.log(rabbit.age);
console.log(fish.swimSpeed);

fish.swim(); */

/* class Rectangle{
  constructor(width, height){
    this.width = width;
    this.height = height;
  }
  set width(newWidth){
    if(newWidth > 0){
      this._width = newWidth;
    }
    else{
      console.error("Width must be a positive number.");
    }
  }
  set height(newHeight){
    if(newHeight > 0){
      this._height = newHeight;
    }
    else{
      console.error("Height must be a positive number.");
    }
  }
  get width(){
    return `${this._width.toFixed(1)} cm`;
  }
  get height(){
    return `${this._height.toFixed(1)} cm`;
  }
  get area(){
    return (this._width * this._height).toFixed(1);
  }
}

const rectangle = new Rectangle (3, 4);
//uvijek je prioritet ako je obj.x = v -> metoda set x(val)
rectangle.width = -100000;
rectangle.height = 6;

console.log(rectangle.width);
console.log(rectangle.height);
console.log(rectangle.area); */

/* class Person{

  constructor (firstName, age){
    this.firstName = firstName;
    this.age = age;
  }

  set firstName(newFirstName){
    if (typeof newFirstName === "string" && newFirstName.length > 0){
      this._firstName = newFirstName;
    }
    else{
      console.error("First name must be a non-empty string");
    }
  }

  set age(newAge){
    if(typeof newAge === "number" && newAge > 0){
      this._age = newAge;
    }
    else{
      console.error("Age must be a non-negative number");
    }
  }
  get firstName(){
    return this._firstName;
  }
  get age(){
    return this._age;
  }
  get fullstring(){
    return this._firstName + " " + this._age;
  }
 
}

const person = new Person("Antun", 75);
console.log(person.firstName);
console.log(person.age);
console.log(person.fullstring); */

/* let a = 1;
let b = 2;

[a,b] = [b, a];

console.log(a);
console.log(b); */

/* const colors = ["red", "green", "blue", "black", "white"];
 *//* [colors[0], colors[4]] = [colors[4],colors[0]];
console.log(colors); */

/* const [first, second, third, ...extraColors] = colors;
console.log(first);
console.log(second);
console.log(third);
console.log(extraColors); */

/* const person1 = {
  firstName : "Spongebob",
  lastName : "SquarePants",
  age: 30,
  job: "Fry Cook",
}
const person2 = {
  firstName : "Patrick",
  lastName : "Star",
  age: 34,
}
//ako nema job property pisat ce unemployed
const {firstName, lastName, age, job="Unemployed"} = person1;
console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job); */

/* function displayPerson({firstName, lastName, age, job="Unemployed"}){
  console.log(`name: ${firstName} ${lastName}`);
  console.log(`age: ${age}`);
  console.log(`job: ${job}`);
}

const person1 = {
  firstName : "Spongebob",
  lastName : "SquarePants",
  age: 30,
  job: "Fry Cook",
}
const person2 = {
  firstName : "Patrick",
  lastName : "Star",
  age: 34,
}

displayPerson(person2); */

/* const person = {
  fullName : "antun barcot",
  age : 30,
  isStudent : true,
  hobbies: ["football", "pc", "phone"],
  address:{
    street: "Papandopulova 11",
    city: "Split",
    country: "Croatia"
  }
}
/* console.log(person.hobbies[2]);
console.log(person.address.city); */

/*for (const property in person.address){
  console.log(person.address[property]);
} */
/* 
class Person{

  constructor (name, age, ...address){
    this.name = name;
    this.age = age;
    this.address = new Address(...address);
  }
}

class Address{

  constructor(street,city,country){
    this.street = street;
    this.city = city;
    this.country = country;
  }
}

const person1 = new Person("Antun", 21, 
  "Papandopulova", "Split", "Croatia");

console.log (person1.address.country); */

/* const fruits = [{name: "apple", color:"red", calories: 95},
                {name: "orange", color:"orange", calories: 45},
                {name: "banana", color:"yellow", calories: 105},
                {name: "coconut", color:"white", calories: 159},
                {name: "pineapple", color:"yellow", calories: 95}]; */
              
/* console.log(fruits[3].color);
fruits.push({name: "grapes", color: "purple", calories: 62});
fruits.pop(); 
fruits.splice(1,2);   
console.log(fruits); */
//krene od 2 i izbrise 1 element -> a to je taj
/* fruits.forEach(fruit => console.log(fruit));

console.log(fruits); */

/* const fruitNames = fruits.map(element => element.name);
const fruitColors = fruits.map(function (x){
  return x.color;
});
console.log(fruitNames);
console.log(fruitColors);
 */

/* const yellowF = fruits.filter(fruit => fruit.color === "yellow");
const lowCal = fruits.filter(voce => voce.calories < 100);
console.log(yellowF);
console.log(lowCal); */

/* const maxFruit = fruits.reduce((max, fruit) => 
  fruit.calories > max.calories ? fruit : max);

console.log(maxFruit); */

/* let fruits = ["apple", "orange", "banana", "coconut", "pineapple"];
fruits.sort();
console.log(fruits); */

/* let numbers = [1,10,2,9,3,8,4,7,5,6];
numbers.sort((a, b) => a - b);  */
//kada ne pise nista onda je return
//compare funkcija kaze da ne sortira leksik, nego po vrijednosti
/* console.log(numbers); */

/* const people = [{name: "Antun", age: 30, gpa: 3.0},
                {name: "Karlo", age: 51, gpa: 2.5},
                {name: "Bevo", age: 74, gpa: 7.6},
                {name: "Siki", age: 49, gpa: 4.0}]; */

/* people.sort((a,b) => a.age - b.age); */

/* people.sort((a,b) => a.name.localeCompare(b.name));
console.log(people); */
/* 
const cards =[`A`, 2, 3, 4, 5, 6, 7, 8, 9, 10, `J`, `Q`, `K`];
shuffle(cards);
console.log(cards);

function shuffle(array){
  for(let i = array.length -1; i > 0; i--){
    const random = Math.floor (Math.random() * (i + 1));
    [array[i], array[random]] = [array[random], array[i]];
  }
} */

/* const date = new Date(2026, 0, 1, 2, 3, 4, 5); */
/* const date = new Date(); */
/* const year = date.getFullYear();
const month = date.getMonth();
const day = date.getDate();
const hour = date.getHours();
const minutes = date.getMinutes();
const dayOfWeek = date.getDay();
console.log(year);
console.log(month);
console.log(day);
console.log(hour);
console.log(minutes);
console.log(dayOfWeek); */

/* date.setFullYear(2027);
date.setMonth(1); */

/* const date1 = new Date("2024-12-31");
const date2 = new Date("2025-12-7");

if (date2 > date1){
  console.log("Ajme meniiii");
}

console.log (date); */
/* 
function outer(){

  let message = "Hello";
  function inner(){
    console.log(message);
  }
  inner();

}

outer(); */

/* function createCounter(){
  let count = 0;
  function increment(){
    count++;
    console.log(`Count increased to ${count}`);
  }
  function getCount(){
    return count;
  }
  return {increment:increment, getCount};
}
const counter = createCounter();
counter.increment();
counter.increment();
console.log (counter.getCount()); */
/* Ne moze se pristupiti varijabli count ni pomocu objekta -> samo funkcija dolazi u obzir */
/* counter.count=0;
console.log (count);
console.log (counter.count); */

/* function createGame(){

  let score = 0;

  function increaseScore(points){
    score += points;
    console.log(`+${points}pts`);
  }
  function decreaseScore(points){
    score -= points;
    console.log(`-${points}pts`);
  }
  function getScore(){
    return score;
  }

  return {increaseScore, decreaseScore, getScore};
}

const game = createGame();

game.increaseScore(5);
game.decreaseScore(2);
console.log(game.getScore()); */

/* const timeoutId = setTimeout(() => {window.alert("Hello")}, 3000);
clearTimeout(timeoutId); */

/* let id;

function startTimer(){
  id = setTimeout(() => window.alert("hello"), 3000);
  console.log("STARTED");
}

function clearTimer(){
  clearTimeout(id);
  console.log("CLEARED");
} */
/* 
import {PI, getCircumference, getArea} from './mathUtil.js';
console.log(PI);
const circumference = getCircumference (10);
const area = getArea(10);
console.log(`${circumference.toFixed(2)}cm`);
console.log(`${area.toFixed(2)}cm^2`); */

/* function func1(callback){
  setTimeout(() => {console.log("Task 1");
    callback(), 3000});
}

function func2(){
  console.log("Task 2");
  console.log("Task 3");
  console.log("Task 4");
}

func1(func2); */

/* try{
  console.log(x);
}
catch(error){
  console.error(error);
}
finally{
  console.log("This always executes");
}
console.log("You have reached the end!"); */

/* try{
  const dividend = Number(window.prompt("Enter a dividend:"));
  const divisor = Number(window.prompt("Enter a divisor:"));

  if (divisor == 0){
    throw new Error("You can't divide by zero!");
  }
  if (isNaN(dividend) || isNaN(divisor)){
    throw new Error("Values must be a number");
  }

  const result = dividend / divisor;
  console.log(result);
}

catch(error){
  console.error(error);
}

console.log("You have reached the end!");  */

/* const myBox = document.getElementById("myBox");
const myButton = document.getElementById("myButton");

myButton.addEventListener("click", event => {
  myBox.style.backgroundColor = "tomato"; 
  myBox.textContent = "OUCH! 😢";
}); 

myButton.addEventListener("mouseover", event => {
  myBox.style.backgroundColor = "yellow"; 
  myBox.textContent = "Don't do it! 👀 ";
});

myButton.addEventListener("mouseout", event => {
  myBox.style.backgroundColor = "lightgreen"; 
  myBox.textContent = " Click Me 😁";
}); */
/* const myBox = document.getElementById("myBox");
const moveAmount = 10;
let x = 0;
let y = 0;
document.addEventListener("keydown", event => {

  document.addEventListener("keydown", event => {
    myBox.textContent = "🤦‍♀️";
    myBox.style.backgroundColor = "tomato";
  });
  document.addEventListener("keyup", event => {
    myBox.textContent = "😜";
    myBox.style.backgroundColor = "lightblue";
  });

  if(event.key.startsWith("Arrow")){
    event.preventDefault();
    switch(event.key){
      case "ArrowUp":
        y -= moveAmount;
        break;
      case "ArrowDown":
        y += moveAmount;
        break;
      case "ArrowLeft":
        x -= moveAmount;
        break;
      case "ArrowRight":
        x += moveAmount;
        break;
    }
    myBox.style.top = `${y}px`;
    myBox.style.left = `${x}px`;
  }
}) */
/* document.addEventListener("keydown", event => {
  myBox.textContent = "🤦‍♀️";
  myBox.style.backgroundColor = "tomato";
});

document.addEventListener("keyup", event => {
  myBox.textContent = "😜";
  myBox.style.backgroundColor = "lightblue";
});
 */
/* const myButton = document.getElementById("myButton");
const myImg = document.getElementById("myImg");

myButton.addEventListener("click", event => {

  if(myImg.style.display === "none"){
    myImg.style.display = "block";
    myButton.textContent= "Hide";
  }else{
    myImg.style.display = "none";
    myButton.textContent = "Show";
  }
}); */
/* let buttons = document.querySelectorAll(".myButtons"); */
/* buttons.forEach(button => {
  button.style.backgroundColor = "green";
  button.textContent = "😁";
}); */
/* buttons.forEach(button => {
  button.addEventListener ("click", event => {
    event.target.style.backgroundColor = "tomato";
  });
}) */
/* buttons.forEach(button => {
  button.addEventListener ("mouseover", event => {
  event.target.style.backgroundColor = "red";
  });
});
button.forEach(button => {
  button.addEventListener ("mouseout", event => {
  event.target.style.backgroundColor = "background-color: #6a6ae4";
  });
}); */
/* const newButton = document.createElement("button");
newButton.textContent = "Button 5";
newButton.classList = "myButtons";
document.body.appendChild(newButton);

buttons = document.querySelectorAll (".myButtons");
console.log(buttons); */
/* 
buttons.forEach (button => {
  button.addEventListener("click", event => {
    event.target.remove();
    buttons = document.querySelectorAll (".myButtons");
    console.log(buttons);
  });
}); */
/* const myH1 = document.getElementById ("myH1");
const myButton = document.getElementById("myButton"); */
/* myButton.classList.add("enabled");
myButton.classList.remove("enabled"); */

/* myButton.addEventListener("mouseover", event => {
  event.target.classList.toggle("hover");
});
myButton.addEventListener("mouseout", event => {
  event.target.classList.toggle("hover");
}); */
/* myH1.classList.add("enabled");
myButton.classList.add("enabled");
myH1.addEventListener("click", event => {
  if(event.target.classList.contains("disabled")){
    event.target.textContent += "😘";
  }else{
    event.target.classList.replace("enabled", "disabled");
  }
});
myButton.addEventListener("click", event => {
  if(event.target.classList.contains("disabled")){
    event.target.textContent += "😘";
  }else{
    event.target.classList.replace("enabled", "disabled");
  }
}); */
/* let buttons = document.querySelectorAll(".myButtons");
buttons.forEach(button => {
  button.classList.add("enabled");
});
buttons.forEach(button => {
  button.addEventListener("mouseover", event => {
    event.target.classList.toggle("hover");
  });
});
buttons.forEach(button => {
  button.addEventListener("mouseout", event => {
    event.target.classList.toggle("hover");
  });
});
buttons.forEach(button => {
  button.addEventListener("click", event => {
    if(event.target.classList.contains("disabled")){
      event.target.textContent += "😉";
    }else{   
      event.target.classList.replace("enabled", "disabled");
    }
  });
}); */

