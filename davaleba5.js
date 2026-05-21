//1. დაწერე ფუნქცია , რომელიც არგუმენტად იღებს sec-ს და ითვლის უკუსვლით იქმადე
//სანამ 0-მდე არ მივა.
//function countdown(sec) {
  //let current = sec;
  //const id = setInterval(() => {
   // console.log(current);
   // if (current === 0) {
    //  clearInterval(id);
    //  return;
   // }
    //current--;
  //}, 1000);
//}
//countdown(5);

//2. დაწერე ფუქნცია ფუქნციას გადააწოდე რიცხვი  და ასევე ლოგე რენდომული რიცხვი იქამდე სანამ ეს 
// გადაცემული და რენდომ რიცხვი არ. დაემთხვევა ერთმამენთს.
//function findmatch(target){
  //const id = setInterval(()=> {
//const random=Math.floor(Math.random()*10)
//console.log(random)
//if (random === target) {
  //clearInterval(id)
  //console.log("დაემთხვა" + random)
//}
 // }, 1000)
//}findmatch(7)

//3.დაწერე ფუქნცია რომელიც მიიღებს n და callback-ს როცა n > 27-ზე გაუშვი ეს callback-ი რომელიც 
// დააკონსოლებს რომ ეს ნამდვილად მეტია 27-ზე სხვა შემთხვევაში დააკონსოლე რომ n ნაკლებია.
//function check(n, callback) {
  //if (n>27) {
    //callback(n)
   //} else {
    //console.log(n + "ნაკლებია 27-ზე")
   //} 
//}
//function mycallback(n) {
  //console.log(n + "მეტია 27-ზე")
//}
//check(28, mycallback)
//check(10, mycallback)

//4.დაწერე ფუქნცია რომელიც პარამეტრად მიიღებს API და დააბრუნებს ამ
//  API-ში მყოფ  
// 4 - users. https://jsonplaceholder.typicode.com/users დაწერე 
// ორივენაირად than/catch & async/await

// then/catch წერტილი
//function getUsers(api) {
  //return fetch(api)
    //.then(response => response.json())
    //.then(data => data.slice(0, 4))
   // .catch(error => console.log("Error:", error));
//}

// async/await წერტილი
//async function getUsersAsync(api) {
  //try {
    //const response = await fetch(api);
    //const data = await response.json();
    //return data.slice(0, 4);
  //} catch(error) {
    //console.log("Error:", error);
  //}
//}
// getUsers("https://jsonplaceholder.typicode.com/users").then(users => 
// console.log(users));
// getUsersAsync("https://jsonplaceholder.typicode.com/users").then(users => 
// console.log(users));

//5) დააწყვილე reduce-თი ცალკე ვისი ასაკიც მეტია 10 ზე და ვისი ასაკიც ნაკლებია 20
//let people = [
 //{ name: "Giorgi", age: 25 },
 //{ name: "Nika", age: 15 },
 //{ name: "Mariam", age: 30 },
// { name: "Luka", age: 18 }
//];
//const grouped = people.reduce((acc, person) => {
 // if (person.age > 10) {
 //   acc.above10.push(person);
 // } else {
 //   acc.belowOrEqual10.push(person);
 // }
 // return acc;
//}, { above10: [], belowOrEqual10: [] });
//console.log(grouped);

//6. დაწერე ფუნქცია რომელიც მიიღებს ორ რიცხვს და callback-ს.
//  თუ პირველი მეტია მეორეზე გაუშვი callback და დაუბეჭდე "მეტია", 
// სხვა შემთხვევაში "ნაკლები ან ტოლია".
//function compare(a, b, callback) {
  //if (a > b) {
    //callback("მეტია");  
  //} else {
    //callback("ნაკლები ან ტოლია");
  //}
//}
//compare(5, 3, console.log); // "მეტია"
//compare(2, 4, console.log); // "ნაკლები ან ტოლია"


//7.დაწერე reduce, რომელიც დააჯგუფებს - ცალკე 20-ზე მეტ ფასიან რიცხვებს და 
//ცალკე 20-ზე ნაკლები ან ტოლი ფასიანი ნივთები
//let products = [
//  { name: "Mouse", price: 15 },
  //{ name: "Keyboard", price: 45 },
  //{ name: "USB Cable", price: 7 },
  //{ name: "Headphones", price: 29.9 },
  //{ name: "Webcam", price: 52 }
//];
//const groupedProducts = products.reduce((acc, product) => {
  //if (product.price > 20) {
    //acc.above20.push(product);
  //} else {
    //acc.belowOrEqual20.push(product);
  //} 
  //return acc;
//}, { above20: [], belowOrEqual20: [] });
//console.log(groupedProducts);

